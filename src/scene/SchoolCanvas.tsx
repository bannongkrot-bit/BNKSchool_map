import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CAMPUS_LOCATIONS, CampusLocation } from '../data/campusLocations';
import { buildSchoolCampus, SchoolSceneRefs } from './schoolModels';

interface SchoolCanvasProps {
  selectedLocationId: string;
  flyNonce: number;
  timeOfDay: number; // 0 = Noon Day, 0.5 = Sunset, 1.0 = Night
  showLabels: boolean;
  onSelectLocation: (id: string) => void;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _projVec = new THREE.Vector3();
const _dayColor = new THREE.Color(0x87cefa);
const _sunsetColor = new THREE.Color(0xf4976c);
const _nightColor = new THREE.Color(0x0b132b);
const _skyTemp = new THREE.Color();

const _daySunColor = new THREE.Color(0xfff5d6);
const _sunsetSunColor = new THREE.Color(0xff9e5e);
const _nightMoonColor = new THREE.Color(0x93c5fd);

const _dayHemiSky = new THREE.Color(0xbbe6ff);
const _sunsetHemiSky = new THREE.Color(0xfdba74);
const _nightHemiSky = new THREE.Color(0x1e293b);

const _dayHemiGround = new THREE.Color(0x4d7c3f);
const _nightHemiGround = new THREE.Color(0x0f172a);

export const SchoolCanvas: React.FC<SchoolCanvasProps> = ({
  selectedLocationId,
  flyNonce,
  timeOfDay,
  showLabels,
  onSelectLocation,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Mutable refs so React UI updates never tear down WebGL
  const timeRef = useRef(timeOfDay);
  const showLabelsRef = useRef(showLabels);
  const selectedIdRef = useRef(selectedLocationId);
  const onSelectRef = useRef(onSelectLocation);

  const flyTargetCam = useRef<THREE.Vector3 | null>(null);
  const flyTargetLook = useRef<THREE.Vector3 | null>(null);

  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    timeRef.current = timeOfDay;
  }, [timeOfDay]);

  useEffect(() => {
    showLabelsRef.current = showLabels;
  }, [showLabels]);

  useEffect(() => {
    onSelectRef.current = onSelectLocation;
  }, [onSelectLocation]);

  // Trigger smooth camera fly-to whenever location or flyNonce changes
  useEffect(() => {
    selectedIdRef.current = selectedLocationId;
    const loc = CAMPUS_LOCATIONS.find((l) => l.id === selectedLocationId);
    if (loc) {
      flyTargetCam.current = new THREE.Vector3(...loc.cameraPosition);
      flyTargetLook.current = new THREE.Vector3(...loc.targetPosition);
    }
  }, [selectedLocationId, flyNonce]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect Software WebGL for rendering cost guard
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87cefa);
    scene.fog = new THREE.FogExp2(0x87cefa, 0.004);

    // Studio RoomEnvironment reflection for metallic poles, finials & glass
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.5, 420);
    const initialLoc = CAMPUS_LOCATIONS[0];
    camera.position.set(...initialLoc.cameraPosition);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(...initialLoc.targetPosition);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.minDistance = 12;
    controls.maxDistance = 155;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minPolarAngle = 0.12;
    controls.update();

    const handleControlStart = () => {
      flyTargetCam.current = null;
      flyTargetLook.current = null;
    };
    controls.addEventListener('start', handleControlStart);

    // 3-Point Outdoor Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xbbe6ff, 0x4d7c3f, 0.78);
    hemiLight.position.set(0, 60, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5d6, 1.85);
    keyLight.position.set(42, 75, 25);
    keyLight.target.position.set(-4, 0, -24);
    scene.add(keyLight.target);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    const shadowBound = 98;
    keyLight.shadow.camera.left = -shadowBound;
    keyLight.shadow.camera.right = shadowBound;
    keyLight.shadow.camera.top = shadowBound;
    keyLight.shadow.camera.bottom = -shadowBound;
    keyLight.shadow.camera.near = 10;
    keyLight.shadow.camera.far = 210;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.03;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5d8ff, 0.45);
    rimLight.position.set(-40, 28, -48);
    scene.add(rimLight);

    // Build Low-Poly Ban Nong Krot School Campus
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const campusRefs: SchoolSceneRefs = buildSchoolCampus(scene, maxAniso);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for clicking 3D buildings directly (layer 1 only)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let lastHoverTime = 0;

    const updatePointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(campusRefs.clickableTargets, false);
      if (hits.length > 0) {
        const locId = hits[0].object.userData.locationId as string | undefined;
        if (locId) {
          onSelectRef.current(locId);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 60) return;
      lastHoverTime = now;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(campusRefs.clickableTargets, false);
      canvas.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointermove', handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let currentTime = timeRef.current;
    let frameId = 0;
    let disposed = false;

    const applyTimeOfDay = (t: number, elapsed: number) => {
      if (t <= 0.5) {
        const k = t / 0.5;
        _skyTemp.copy(_dayColor).lerp(_sunsetColor, k);
        keyLight.color.copy(_daySunColor).lerp(_sunsetSunColor, k);
        keyLight.intensity = THREE.MathUtils.lerp(1.85, 1.35, k);
        hemiLight.color.copy(_dayHemiSky).lerp(_sunsetHemiSky, k);
        hemiLight.groundColor.copy(_dayHemiGround);
        hemiLight.intensity = THREE.MathUtils.lerp(0.8, 0.55, k);
        rimLight.intensity = THREE.MathUtils.lerp(0.45, 0.35, k);
      } else {
        const k = (t - 0.5) / 0.5;
        _skyTemp.copy(_sunsetColor).lerp(_nightColor, k);
        keyLight.color.copy(_sunsetSunColor).lerp(_nightMoonColor, k);
        keyLight.intensity = THREE.MathUtils.lerp(1.35, 0.45, k);
        hemiLight.color.copy(_sunsetHemiSky).lerp(_nightHemiSky, k);
        hemiLight.groundColor.copy(_dayHemiGround).lerp(_nightHemiGround, k);
        hemiLight.intensity = THREE.MathUtils.lerp(0.55, 0.32, k);
        rimLight.intensity = THREE.MathUtils.lerp(0.35, 0.25, k);
      }

      (scene.background as THREE.Color).copy(_skyTemp);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(_skyTemp);
        scene.fog.density = THREE.MathUtils.lerp(0.0036, 0.0054, Math.max(0, (t - 0.3) / 0.7));
      }

      const sunAngle = THREE.MathUtils.lerp(Math.PI * 0.36, -Math.PI * 0.12, t);
      const sunRadius = 115;
      campusRefs.sunMesh.position.set(
        Math.cos(sunAngle) * sunRadius * 0.7,
        Math.sin(sunAngle) * sunRadius + 8,
        -60
      );
      campusRefs.sunMesh.visible = t < 0.72;

      const moonAngle = THREE.MathUtils.lerp(-Math.PI * 0.15, Math.PI * 0.32, t);
      campusRefs.moonMesh.position.set(
        -Math.cos(moonAngle) * 110 * 0.65,
        Math.sin(moonAngle) * 105 + 12,
        -70
      );
      campusRefs.moonMesh.visible = t > 0.52;

      if (t <= 0.65) {
        keyLight.position.set(
          Math.cos(sunAngle) * 65,
          Math.max(16, Math.sin(sunAngle) * 75),
          35
        );
      } else {
        keyLight.position.set(-42, 48, -32);
      }

      const nightFactor = THREE.MathUtils.smoothstep(t, 0.45, 0.85);

      const starMat = campusRefs.stars.material as THREE.PointsMaterial;
      starMat.opacity = nightFactor * (0.85 + Math.sin(elapsed * 2.0) * 0.12);
      campusRefs.stars.visible = nightFactor > 0.02;

      campusRefs.windowMaterials.forEach((mat, i) => {
        const base = i === campusRefs.windowMaterials.length - 1 ? 0.15 : 0;
        mat.emissiveIntensity = base + nightFactor * 1.85;
      });

      campusRefs.lampBulbMaterials.forEach((mat) => {
        mat.emissiveIntensity = nightFactor * 2.6;
      });
      campusRefs.lampPools.forEach((mat) => {
        mat.opacity = nightFactor * 0.36;
      });
      campusRefs.nightLights.forEach((pt, idx) => {
        const targetInt = idx >= 6 ? 18 : 26;
        pt.intensity = nightFactor * targetInt;
      });

      campusRefs.headlightMaterials.forEach((mat) => {
        mat.emissiveIntensity = 0.25 + nightFactor * 2.8;
      });
      campusRefs.taillightMaterials.forEach((mat) => {
        mat.emissiveIntensity = 0.3 + nightFactor * 2.2;
      });

      renderer.toneMappingExposure = THREE.MathUtils.lerp(1.08, 1.22, nightFactor);
    };

    const updateFloatingLabels = (w: number, h: number) => {
      const visible = showLabelsRef.current;
      for (const loc of CAMPUS_LOCATIONS) {
        if (!loc.showFloatingLabel) continue;
        const btn = labelRefs.current[loc.id];
        if (!btn) continue;

        if (!visible) {
          btn.style.opacity = '0';
          btn.style.pointerEvents = 'none';
          continue;
        }

        _projVec.set(loc.labelPosition[0], loc.labelPosition[1], loc.labelPosition[2]);
        _projVec.project(camera);

        if (_projVec.z > 1 || _projVec.z < -1) {
          btn.style.opacity = '0';
          btn.style.pointerEvents = 'none';
          continue;
        }

        const x = ((_projVec.x + 1) / 2) * w;
        const y = ((-_projVec.y + 1) / 2) * h;

        if (x < -80 || x > w + 80 || y < -40 || y > h + 40) {
          btn.style.opacity = '0';
          btn.style.pointerEvents = 'none';
          continue;
        }

        btn.style.opacity = '1';
        btn.style.pointerEvents = 'auto';
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      currentTime = THREE.MathUtils.damp(currentTime, timeRef.current, 6, delta);
      applyTimeOfDay(currentTime, elapsed);

      // Animate Thai flags in gentle breeze
      for (const flag of campusRefs.wavingFlags) {
        const pos = flag.mesh.geometry.attributes.position as THREE.BufferAttribute;
        const base = flag.basePositions;
        for (let i = 0; i < pos.count; i++) {
          const bx = base[i * 3];
          const bz = base[i * 3 + 2];
          const wave = Math.sin(elapsed * 4.2 - bx * 2.3 + flag.phase) * flag.amplitude * (bx / 2.2);
          pos.setZ(i, bz + wave);
        }
        pos.needsUpdate = true;
      }

      // Spin white decorative windmill gently
      if (campusRefs.windmillBlades) {
        campusRefs.windmillBlades.rotation.z -= delta * 1.65;
      }

      // Drive vehicles smoothly back & forth along Highway and West Road
      for (const v of campusRefs.vehicles) {
        if (v.axis === 'x') {
          v.mesh.position.x += v.speed * delta;
          if (v.speed > 0 && v.mesh.position.x > v.maxCoord) {
            v.mesh.position.x = v.minCoord;
          } else if (v.speed < 0 && v.mesh.position.x < v.minCoord) {
            v.mesh.position.x = v.maxCoord;
          }
        } else {
          v.mesh.position.z += v.speed * delta;
          if (v.speed > 0 && v.mesh.position.z > v.maxCoord) {
            v.mesh.position.z = v.minCoord;
          } else if (v.speed < 0 && v.mesh.position.z < v.minCoord) {
            v.mesh.position.z = v.maxCoord;
          }
        }
      }

      // Animate students playing soccer on the football pitch
      if (campusRefs.soccerBall) {
        const bx = Math.sin(elapsed * 1.15) * 4.2;
        const bz = Math.sin(elapsed * 0.72) * 3.8;
        const by = 0.26 + Math.abs(Math.sin(elapsed * 3.8)) * 0.55;
        campusRefs.soccerBall.position.set(bx, by, bz);
        campusRefs.soccerBall.rotation.x += delta * 4.5;
        campusRefs.soccerBall.rotation.z += delta * 3.2;

        for (const p of campusRefs.soccerPlayers) {
          if (p.isKeeper) {
            const kx = p.baseX + Math.sin(elapsed * 1.6 + p.phase) * 1.4;
            p.group.position.x = kx;
            p.group.rotation.y = Math.atan2(bx - kx, bz - p.baseZ);
            p.leftLeg.rotation.x = Math.sin(elapsed * 4.5 + p.phase) * 0.22;
            p.rightLeg.rotation.x = -p.leftLeg.rotation.x;
          } else {
            const px = p.baseX + Math.sin(elapsed * 1.15 + p.phase) * 1.35;
            const pz = p.baseZ + Math.cos(elapsed * 0.9 + p.phase) * 1.1;
            p.group.position.x = px;
            p.group.position.z = pz;
            p.group.rotation.y = Math.atan2(bx - px, bz - pz);
            const stride = Math.sin(elapsed * 7.2 + p.phase) * 0.55;
            p.leftLeg.rotation.x = stride;
            p.rightLeg.rotation.x = -stride;
          }
        }
      }

      // Gently drift low-poly clouds
      for (let i = 0; i < campusRefs.clouds.length; i++) {
        const cg = campusRefs.clouds[i];
        cg.position.x += delta * (0.45 + i * 0.08);
        if (cg.position.x > 78) cg.position.x = -78;
      }

      // Smooth camera fly-to interpolation with arrival stop
      if (flyTargetCam.current && flyTargetLook.current) {
        const dampSpeed = 4.8;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, flyTargetCam.current.x, dampSpeed, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, flyTargetCam.current.y, dampSpeed, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, flyTargetCam.current.z, dampSpeed, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, flyTargetLook.current.x, dampSpeed, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, flyTargetLook.current.y, dampSpeed, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, flyTargetLook.current.z, dampSpeed, delta);

        const distCam = camera.position.distanceTo(flyTargetCam.current);
        const distLook = controls.target.distanceTo(flyTargetLook.current);
        if (distCam < 0.08 && distLook < 0.08) {
          flyTargetCam.current = null;
          flyTargetLook.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      const curW = container?.clientWidth || window.innerWidth;
      const curH = container?.clientHeight || window.innerHeight;
      updateFloatingLabels(curW, curH);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', handleControlStart);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      controls.dispose();
      envTex.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const isNightUI = timeOfDay >= 0.62;

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div ref={mountRef} className="w-full h-full" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        {CAMPUS_LOCATIONS.filter((l) => l.showFloatingLabel).map((loc: CampusLocation) => {
          const isActive = selectedLocationId === loc.id;
          return (
            <button
              key={loc.id}
              ref={(el) => {
                labelRefs.current[loc.id] = el;
              }}
              type="button"
              onClick={() => onSelectLocation(loc.id)}
              style={{
                opacity: 0,
                left: 0,
                top: 0,
              }}
              className={`group absolute flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium shadow-md transition-colors duration-150 cursor-pointer whitespace-nowrap border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive
                  ? 'bg-sky-600 text-white border-sky-300 shadow-sky-900/30'
                  : isNightUI
                  ? 'bg-slate-900/90 text-slate-100 border-slate-600/80 hover:bg-sky-700 hover:border-sky-400'
                  : 'bg-white/92 text-slate-800 border-slate-300/80 hover:bg-sky-600 hover:text-white hover:border-sky-500'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: isActive ? '#fde047' : loc.accentColor }}
              />
              <span>{loc.shortName}</span>
            </button>
          );
        })}
      </div>

      {contextLost && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/95 text-white p-6">
          <div className="max-w-sm text-center space-y-2">
            <p className="font-display text-lg font-semibold">กำลังกู้คืนการแสดงผล 3 มิติ</p>
            <p className="text-sm text-slate-300">
              กราฟิก WebGL หยุดชั่วคราว กรุณารอสักครู่หรือรีเฟรชหน้าเว็บ
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
