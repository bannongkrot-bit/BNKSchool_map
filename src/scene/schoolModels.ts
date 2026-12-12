import * as THREE from 'three';
import {
  createBasketballCourtTexture,
  createHighwaySignTexture,
  createKhokNongNaSignTexture,
  createMilestoneTexture,
  createRoadTexture,
  createSchoolSignTexture,
  createSimpleBannerTexture,
  createSoccerFieldTexture,
  createThaiFlagTexture,
  createVolleyballCourtTexture,
  createWallSignTexture,
  createZebraCrosswalkTexture,
} from './textures';

export interface WavingFlag {
  mesh: THREE.Mesh;
  basePositions: Float32Array;
  phase: number;
  amplitude: number;
}

export interface AnimatedVehicle {
  mesh: THREE.Group;
  axis: 'x' | 'z';
  speed: number;
  minCoord: number;
  maxCoord: number;
}

export interface AnimatedSoccerPlayer {
  group: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  baseX: number;
  baseZ: number;
  phase: number;
  isKeeper: boolean;
}

export interface SchoolSceneRefs {
  clickableTargets: THREE.Object3D[];
  windowMaterials: THREE.MeshStandardMaterial[];
  lampBulbMaterials: THREE.MeshStandardMaterial[];
  lampPools: THREE.MeshBasicMaterial[];
  nightLights: THREE.PointLight[];
  headlightMaterials: THREE.MeshStandardMaterial[];
  taillightMaterials: THREE.MeshStandardMaterial[];
  wavingFlags: WavingFlag[];
  windmillBlades: THREE.Group | null;
  vehicles: AnimatedVehicle[];
  soccerPlayers: AnimatedSoccerPlayer[];
  soccerBall: THREE.Mesh | null;
  clouds: THREE.Group[];
  stars: THREE.Points;
  sunMesh: THREE.Mesh;
  moonMesh: THREE.Mesh;
}

function tagClickable(obj: THREE.Object3D, locationId: string, list: THREE.Object3D[]) {
  obj.traverse((child) => {
    child.userData.locationId = locationId;
    child.layers.enable(1);
    if ((child as THREE.Mesh).isMesh) {
      list.push(child);
    }
  });
}

function createLowPolyTree(
  trunkHeight: number,
  canopyRadius: number,
  canopyColor: number,
  trunkColor = 0x7c4a2d
): THREE.Group {
  const group = new THREE.Group();

  const trunkMat = new THREE.MeshStandardMaterial({
    color: trunkColor,
    roughness: 0.9,
    metalness: 0.0,
    flatShading: true,
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: canopyColor,
    roughness: 0.72,
    metalness: 0.0,
    flatShading: true,
  });

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(canopyRadius * 0.12, canopyRadius * 0.18, trunkHeight, 6),
    trunkMat
  );
  trunk.position.y = trunkHeight / 2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const offsets: [number, number, number, number][] = [
    [0, trunkHeight + canopyRadius * 0.45, 0, canopyRadius],
    [-canopyRadius * 0.45, trunkHeight + canopyRadius * 0.25, canopyRadius * 0.25, canopyRadius * 0.72],
    [canopyRadius * 0.45, trunkHeight + canopyRadius * 0.28, -canopyRadius * 0.2, canopyRadius * 0.7],
    [0, trunkHeight + canopyRadius * 0.75, canopyRadius * 0.15, canopyRadius * 0.65],
  ];

  offsets.forEach(([x, y, z, r]) => {
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), leafMat);
    crown.position.set(x, y, z);
    crown.castShadow = true;
    crown.receiveShadow = true;
    group.add(crown);
  });

  return group;
}

function createPalmTree(height: number): THREE.Group {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.2, height, 6),
    new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.9, flatShading: true })
  );
  trunk.position.y = height / 2;
  trunk.castShadow = true;
  g.add(trunk);

  const frondMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.75, flatShading: true });
  for (let i = 0; i < 6; i++) {
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.2, 4), frondMat);
    const angle = (i / 6) * Math.PI * 2;
    frond.position.set(Math.cos(angle) * 0.85, height + 0.1, Math.sin(angle) * 0.85);
    frond.rotation.z = -Math.PI / 2.6;
    frond.rotation.y = -angle;
    frond.castShadow = true;
    g.add(frond);
  }
  return g;
}

function createWavingFlagMesh(
  width: number,
  height: number,
  material: THREE.Material,
  phase: number,
  amplitude = 0.12
): { mesh: THREE.Mesh; flagData: WavingFlag } {
  const geo = new THREE.PlaneGeometry(width, height, 10, 5);
  geo.translate(width / 2, 0, 0);
  const basePositions = new Float32Array(geo.attributes.position.array);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  return {
    mesh,
    flagData: { mesh, basePositions, phase, amplitude },
  };
}

function createCuteAnimalStatue(color: number, spotColor: number, isGiraffe: boolean): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.7, flatShading: true });
  const accentMat = new THREE.MeshStandardMaterial({ color: spotColor, roughness: 0.65, flatShading: true });

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.25, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.85, flatShading: true })
  );
  plinth.position.y = 0.125;
  g.add(plinth);

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.32), bodyMat);
  body.position.set(0, 0.55, 0);
  body.castShadow = true;
  g.add(body);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.11, isGiraffe ? 0.65 : 0.35, 6),
    bodyMat
  );
  neck.position.set(0.18, isGiraffe ? 0.95 : 0.82, 0);
  neck.rotation.z = -0.15;
  g.add(neck);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.22), accentMat);
  head.position.set(0.26, isGiraffe ? 1.28 : 1.0, 0);
  g.add(head);

  return g;
}

function createSatelliteDish(color: number): THREE.Group {
  const dish = new THREE.Group();
  const arm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.05, 0.45, 6),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 })
  );
  arm.position.y = 0.22;
  dish.add(arm);

  const bowl = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.45),
    new THREE.MeshStandardMaterial({ color, roughness: 0.35, side: THREE.DoubleSide })
  );
  bowl.position.set(0, 0.48, 0);
  bowl.rotation.x = Math.PI * 0.68;
  dish.add(bowl);
  return dish;
}

function createLowPolyVehicle(
  kind: 'sedan' | 'pickup' | 'van' | 'motorbike',
  bodyColor: number,
  headlightMat: THREE.MeshStandardMaterial,
  taillightMat: THREE.MeshStandardMaterial
): THREE.Group {
  // Forward direction is local +X
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.42, metalness: 0.15, flatShading: true });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.2, metalness: 0.3 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 });

  if (kind === 'motorbike') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.5, 0.42), bodyMat);
    frame.position.set(0, 0.55, 0);
    frame.castShadow = true;
    g.add(frame);

    const riderBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.65, 0.38),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.75 })
    );
    riderBody.position.set(-0.08, 1.08, 0);
    g.add(riderBody);

    const helmet = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.2, 0),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    helmet.position.set(-0.04, 1.56, 0);
    g.add(helmet);

    [-0.52, 0.52].forEach((wx) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 10), wheelMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.28, 0);
      g.add(wheel);
    });

    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.18), headlightMat);
    hl.position.set(0.74, 0.78, 0);
    g.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.18), taillightMat);
    tl.position.set(-0.74, 0.68, 0);
    g.add(tl);

    return g;
  }

  const length = kind === 'van' ? 4.3 : kind === 'pickup' ? 4.1 : 3.6;
  const width = 1.75;

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(length, 0.68, width), bodyMat);
  chassis.position.y = 0.62;
  chassis.castShadow = true;
  g.add(chassis);

  if (kind === 'pickup') {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.7, 1.56), bodyMat);
    cab.position.set(0.55, 1.25, 0);
    cab.castShadow = true;
    g.add(cab);

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.48, 1.6), glassMat);
    windshield.position.set(0.62, 1.26, 0);
    g.add(windshield);

    const bedWall = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.15, 1.38),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 })
    );
    bedWall.position.set(-1.1, 0.92, 0);
    g.add(bedWall);
  } else if (kind === 'van') {
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.92, 1.62), bodyMat);
    cabin.position.set(-0.08, 1.36, 0);
    cabin.castShadow = true;
    g.add(cabin);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.48, 1.66), glassMat);
    glass.position.set(0.05, 1.42, 0);
    g.add(glass);
  } else {
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.62, 1.5), bodyMat);
    cabin.position.set(-0.1, 1.24, 0);
    cabin.castShadow = true;
    g.add(cabin);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.44, 1.54), glassMat);
    glass.position.set(-0.05, 1.25, 0);
    g.add(glass);
  }

  const wheelOffsetX = length * 0.31;
  [-wheelOffsetX, wheelOffsetX].forEach((wx) => {
    [-width * 0.48, width * 0.48].forEach((wz) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10), wheelMat);
      tire.rotation.x = Math.PI / 2;
      tire.position.set(wx, 0.34, wz);
      g.add(tire);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.26, 8), rimMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, 0.34, wz);
      g.add(hub);
    });
  });

  [-0.56, 0.56].forEach((lz) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.28), headlightMat);
    hl.position.set(length / 2 + 0.02, 0.66, lz);
    g.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.28), taillightMat);
    tl.position.set(-length / 2 - 0.02, 0.66, lz);
    g.add(tl);
  });

  return g;
}

function createLowPolyStudent(
  shirtColor: number,
  shortsColor: number
): { group: THREE.Group; leftLeg: THREE.Mesh; rightLeg: THREE.Mesh } {
  const group = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.75 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.65, flatShading: true });
  const shortsMat = new THREE.MeshStandardMaterial({ color: shortsColor, roughness: 0.75 });

  const legGeo = new THREE.BoxGeometry(0.14, 0.42, 0.14);
  legGeo.translate(0, -0.21, 0);

  const leftLeg = new THREE.Mesh(legGeo, skinMat);
  leftLeg.position.set(-0.1, 0.44, 0);
  leftLeg.castShadow = true;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, skinMat);
  rightLeg.position.set(0.1, 0.44, 0);
  rightLeg.castShadow = true;
  group.add(rightLeg);

  const shorts = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.24), shortsMat);
  shorts.position.y = 0.52;
  group.add(shorts);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 0.24), shirtMat);
  torso.position.y = 0.84;
  torso.castShadow = true;
  group.add(torso);

  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 1), skinMat);
  head.position.y = 1.24;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.19, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
    hairMat
  );
  hair.position.y = 1.26;
  group.add(hair);

  return { group, leftLeg, rightLeg };
}

export function buildSchoolCampus(scene: THREE.Scene, maxAnisotropy: number): SchoolSceneRefs {
  const clickableTargets: THREE.Object3D[] = [];
  const windowMaterials: THREE.MeshStandardMaterial[] = [];
  const lampBulbMaterials: THREE.MeshStandardMaterial[] = [];
  const lampPools: THREE.MeshBasicMaterial[] = [];
  const nightLights: THREE.PointLight[] = [];
  const headlightMaterials: THREE.MeshStandardMaterial[] = [];
  const taillightMaterials: THREE.MeshStandardMaterial[] = [];
  const wavingFlags: WavingFlag[] = [];
  const vehicles: AnimatedVehicle[] = [];
  const soccerPlayers: AnimatedSoccerPlayer[] = [];
  const clouds: THREE.Group[] = [];
  let windmillBlades: THREE.Group | null = null;
  let soccerBall: THREE.Mesh | null = null;

  const texSchoolSign = createSchoolSignTexture(maxAnisotropy);
  const texWallSign = createWallSignTexture(maxAnisotropy);
  const texMilestone = createMilestoneTexture(maxAnisotropy);
  const texHighwaySign = createHighwaySignTexture(maxAnisotropy);
  const texKhokSign = createKhokNongNaSignTexture(maxAnisotropy);
  const texVolleySign = createSimpleBannerTexture('สนามวอลเลย์บอล', '#15803d', '#ffffff', maxAnisotropy);
  const texBblSign = createSimpleBannerTexture('สนามเด็กเล่น BBL', '#1d4ed8', '#fef08a', maxAnisotropy);
  const texHallSign = createSimpleBannerTexture('เฉลิมพระเกียรติ ร.๙', '#99f6e4', '#134e4a', maxAnisotropy);
  const texCanteenSign = createSimpleBannerTexture('โรงอาหาร', '#dcfce7', '#166534', maxAnisotropy);
  const texParkingSign = createSimpleBannerTexture('โรงจอดรถ', '#334155', '#f8fafc', maxAnisotropy);
  const texShopSign = createSimpleBannerTexture('ร้านค้าโรงเรียน', '#f8fafc', '#7c2d12', maxAnisotropy);
  const texGardenSign = createSimpleBannerTexture('สวนเกษตรลุงฮุย', '#7c2d12', '#fef3c7', maxAnisotropy);
  const texThaiFlag = createThaiFlagTexture(maxAnisotropy);
  const texBasketball = createBasketballCourtTexture(maxAnisotropy);
  const texVolleyball = createVolleyballCourtTexture(maxAnisotropy);
  const texSoccer = createSoccerFieldTexture(maxAnisotropy);
  const texRoad = createRoadTexture(maxAnisotropy);
  const texZebra = createZebraCrosswalkTexture(maxAnisotropy);

  const thaiFlagMat = new THREE.MeshStandardMaterial({
    map: texThaiFlag,
    side: THREE.DoubleSide,
    roughness: 0.75,
  });
  const royalFlagMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    side: THREE.DoubleSide,
    roughness: 0.7,
  });

  // Shared campus window material (glows warm at night)
  const campusWinMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.2,
    metalness: 0.4,
    emissive: new THREE.Color(0xffd166),
    emissiveIntensity: 0,
  });
  windowMaterials.push(campusWinMat);

  const sharedHeadlightMat = new THREE.MeshStandardMaterial({
    color: 0xfef9c3,
    roughness: 0.2,
    emissive: new THREE.Color(0xfef08a),
    emissiveIntensity: 0.25,
  });
  headlightMaterials.push(sharedHeadlightMat);

  const sharedTaillightMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    roughness: 0.25,
    emissive: new THREE.Color(0xef4444),
    emissiveIntensity: 0.3,
  });
  taillightMaterials.push(sharedTaillightMat);

  // ---------------------------------------------------------------------------
  // 1. EXPANSIVE GROUND & RURAL TERRAIN (Zero void box)
  // ---------------------------------------------------------------------------
  const outerGround = new THREE.Mesh(
    new THREE.CircleGeometry(250, 48),
    new THREE.MeshStandardMaterial({ color: 0x7bc96f, roughness: 0.95, flatShading: true })
  );
  outerGround.rotation.x = -Math.PI / 2;
  outerGround.position.y = -0.04;
  outerGround.receiveShadow = true;
  scene.add(outerGround);

  // Farmland patches around school
  const fieldPatchMatA = new THREE.MeshStandardMaterial({ color: 0x65b85c, roughness: 0.95 });
  const fieldPatchMatB = new THREE.MeshStandardMaterial({ color: 0x86d46b, roughness: 0.95 });
  [
    [-95, -30, 56, 120, true],
    [82, -25, 58, 120, false],
    [0, -112, 160, 62, true],
    [-68, 76, 70, 36, false],
    [68, 76, 70, 36, true],
  ].forEach(([px, pz, pw, pd, alt]) => {
    const patch = new THREE.Mesh(
      new THREE.PlaneGeometry(pw as number, pd as number),
      alt ? fieldPatchMatA : fieldPatchMatB
    );
    patch.rotation.x = -Math.PI / 2;
    patch.position.set(px as number, -0.02, pz as number);
    patch.receiveShadow = true;
    scene.add(patch);
  });

  // Main campus turf (covers main campus + West school compound + rear toilet behind multipurpose)
  const campusGround = new THREE.Mesh(
    new THREE.PlaneGeometry(88, 146),
    new THREE.MeshStandardMaterial({ color: 0x84d975, roughness: 0.92 })
  );
  campusGround.rotation.x = -Math.PI / 2;
  campusGround.position.set(-7, 0, -32);
  campusGround.receiveShadow = true;
  scene.add(campusGround);

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.88 });
  const roadConcreteMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.88 });
  const whiteTrimMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 });
  const poleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.25 });

  // Central courtyard concrete apron (North of Volleyball court up to Main Building)
  const northApron = new THREE.Mesh(new THREE.BoxGeometry(52, 0.05, 17), concreteMat);
  northApron.position.set(-1, 0.025, -26.5);
  northApron.receiveShadow = true;
  scene.add(northApron);

  // Rear concrete walkways linking Main Building -> Khok Nong Na -> Canteen -> Multipurpose Hall -> Rear Toilet
  [-39.8, -58.6, -70.2, -85.2].forEach((wz) => {
    const rearWalk = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.04, 3.4), roadConcreteMat);
    rearWalk.position.set(-2, 0.02, wz);
    rearWalk.receiveShadow = true;
    scene.add(rearWalk);
  });

  // ---------------------------------------------------------------------------
  // 2. SOUTH ZONE: HIGHWAY (กำแพงเพชร-พิจิตร), SIGN + WINDMILL, GATE, BASKETBALL, FOOTBALL
  // ---------------------------------------------------------------------------
  const mainRoadGroup = new THREE.Group();
  const mainRoad = new THREE.Mesh(
    new THREE.PlaneGeometry(250, 10),
    new THREE.MeshStandardMaterial({ map: texRoad, roughness: 0.85, metalness: 0.05 })
  );
  mainRoad.rotation.x = -Math.PI / 2;
  mainRoad.position.set(0, 0.02, 45);
  mainRoad.receiveShadow = true;
  mainRoadGroup.add(mainRoad);

  // Highway shoulder curbs with openings at West & East entrance roads
  [
    [-81.5, 96],
    [-1.5, 52],
    [77, 94],
  ].forEach(([cx, cw]) => {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(cw, 0.14, 0.4), roadConcreteMat);
    curb.position.set(cx, 0.07, 39.8);
    mainRoadGroup.add(curb);
  });

  // Highway Sign "กำแพงเพชร - พิจิตร"
  const hwSign = new THREE.Group();
  hwSign.position.set(14, 0, 39.2);
  [-1.3, 1.3].forEach((px) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 3.2, 6), poleMat);
    leg.position.set(px, 1.6, 0);
    leg.castShadow = true;
    hwSign.add(leg);
  });
  const hwBoard = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 1.9, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.55 })
  );
  hwBoard.position.set(0, 2.8, 0);
  hwBoard.castShadow = true;
  hwSign.add(hwBoard);
  const hwFace = new THREE.Mesh(
    new THREE.PlaneGeometry(4.0, 1.75),
    new THREE.MeshStandardMaterial({ map: texHighwaySign, roughness: 0.45 })
  );
  hwFace.position.set(0, 2.8, 0.09);
  hwSign.add(hwFace);
  mainRoadGroup.add(hwSign);

  scene.add(mainRoadGroup);
  tagClickable(mainRoadGroup, 'main_road', clickableTargets);

  // West Entrance Road (running North-South from Highway between West Yard Fence and Main Campus)
  const westRoad = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.04, 142), roadConcreteMat);
  westRoad.position.set(-30.5, 0.02, -26);
  westRoad.receiveShadow = true;
  scene.add(westRoad);

  // Zebra Crosswalk on West Road near Kindergarten / Cross-Road
  const zebraMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 4.2),
    new THREE.MeshStandardMaterial({
      map: texZebra,
      roughness: 0.8,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );
  zebraMesh.rotation.x = -Math.PI / 2;
  zebraMesh.position.set(-30.5, 0.05, 2.5);
  scene.add(zebraMesh);

  // Cross-Campus Concrete Road between Volleyball & Football Field (ถนนตัดผ่านระหว่างสนามวอลเล่ย์กับสนามฟุตบอล)
  const crossRoadGroup = new THREE.Group();
  const crossRoad = new THREE.Mesh(new THREE.BoxGeometry(56.5, 0.045, 4.2), roadConcreteMat);
  crossRoad.position.set(-0.2, 0.025, 2.5);
  crossRoad.receiveShadow = true;
  crossRoadGroup.add(crossRoad);

  [-1.95, 1.95].forEach((lz) => {
    const line = new THREE.Mesh(new THREE.BoxGeometry(55.5, 0.05, 0.16), whiteTrimMat);
    line.position.set(-0.2, 0.03, 2.5 + lz);
    crossRoadGroup.add(line);
  });

  // East Concrete Road connecting cross road & East buildings all the way out to Main Highway (Photo 3 right)
  const eastLane = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.04, 140), roadConcreteMat);
  eastLane.position.set(27.5, 0.02, -25);
  eastLane.receiveShadow = true;
  crossRoadGroup.add(eastLane);

  scene.add(crossRoadGroup);
  tagClickable(crossRoadGroup, 'cross_road', clickableTargets);

  // Iconic School Sign (ป้ายชื่อโรงเรียนบ้านหนองกรด) + Windmill + Milestone + Sheep + WELCOME
  const signGroup = new THREE.Group();
  signGroup.position.set(-17.5, 0, 36.5);

  const signYellowBase = new THREE.Mesh(
    new THREE.BoxGeometry(9.2, 0.75, 1.3),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.75 })
  );
  signYellowBase.position.y = 0.375;
  signYellowBase.castShadow = true;
  signGroup.add(signYellowBase);

  const signFrame = new THREE.Mesh(
    new THREE.BoxGeometry(8.8, 3.1, 0.95),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.65 })
  );
  signFrame.position.y = 2.25;
  signFrame.castShadow = true;
  signGroup.add(signFrame);

  const signCap = new THREE.Mesh(
    new THREE.BoxGeometry(9.4, 0.25, 1.35),
    new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.65 })
  );
  signCap.position.y = 3.88;
  signGroup.add(signCap);

  const signFaceMat = new THREE.MeshStandardMaterial({ map: texSchoolSign, roughness: 0.5 });
  const signFaceFront = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 2.75), signFaceMat);
  signFaceFront.position.set(0, 2.25, 0.49);
  signGroup.add(signFaceFront);

  const signFaceBack = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 2.75), signFaceMat);
  signFaceBack.position.set(0, 2.25, -0.49);
  signFaceBack.rotation.y = Math.PI;
  signGroup.add(signFaceBack);

  for (let i = 0; i < 7; i++) {
    const px = -3.3 + i * 1.1;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.8, 6), poleMat);
    pole.position.set(px, 4.9, 0);
    signGroup.add(pole);
    const { mesh: fMesh, flagData } = createWavingFlagMesh(0.75, 0.48, thaiFlagMat, i * 0.6, 0.06);
    fMesh.position.set(px, 5.5, 0);
    signGroup.add(fMesh);
    wavingFlags.push(flagData);
  }

  // White Milestone Marker ("โรงเรียนบ้านหนองกรด กม. 4")
  const milestoneGroup = new THREE.Group();
  milestoneGroup.position.set(-5.8, 0, 0.3);
  const msBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 1.55, 0.9),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 })
  );
  msBody.position.y = 0.775;
  msBody.castShadow = true;
  milestoneGroup.add(msBody);
  const msRoof = new THREE.Mesh(
    new THREE.ConeGeometry(0.85, 0.55, 4),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.7, flatShading: true })
  );
  msRoof.rotation.y = Math.PI / 4;
  msRoof.position.y = 1.82;
  milestoneGroup.add(msRoof);
  const msFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.0, 1.35),
    new THREE.MeshStandardMaterial({ map: texMilestone, roughness: 0.55 })
  );
  msFace.position.set(0, 0.8, 0.46);
  milestoneGroup.add(msFace);
  signGroup.add(milestoneGroup);

  // Cute White Decorative Windmill right of School Sign (กังหันลมสีขาว Photo 2 & 3!)
  const windmillGroup = new THREE.Group();
  windmillGroup.position.set(6.2, 0, 1.5);
  const wmBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.75, 1.4, 8),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.7, flatShading: true })
  );
  wmBase.position.y = 0.7;
  wmBase.castShadow = true;
  windmillGroup.add(wmBase);
  const wmTower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.55, 1.3, 8),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.65, flatShading: true })
  );
  wmTower.position.y = 2.0;
  wmTower.castShadow = true;
  windmillGroup.add(wmTower);

  const bladesGroup = new THREE.Group();
  bladesGroup.position.set(0, 2.35, 0.45);
  for (let b = 0; b < 4; b++) {
    const bladePivot = new THREE.Group();
    bladePivot.rotation.z = (b * Math.PI) / 2;
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 1.25, 0.06),
      whiteTrimMat
    );
    blade.position.y = 0.65;
    blade.castShadow = true;
    bladePivot.add(blade);
    bladesGroup.add(bladePivot);
  }
  const hubCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
  );
  bladesGroup.add(hubCap);
  windmillGroup.add(bladesGroup);
  windmillBlades = bladesGroup;
  signGroup.add(windmillGroup);

  // Colorful "WELCOME" lawn markers & cute sheep statues (Photo 2 & 4)
  const welcomeColors = [0xec4899, 0xf97316, 0xfacc15, 0x22c55e, 0x06b6d4, 0x3b82f6, 0xa855f7];
  welcomeColors.forEach((wc, idx) => {
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.42, 0.14),
      new THREE.MeshStandardMaterial({ color: wc, roughness: 0.5 })
    );
    block.position.set(-2.4 + idx * 0.75, 0.25, 1.6);
    signGroup.add(block);
  });

  for (let s = 0; s < 3; s++) {
    const sheep = new THREE.Group();
    sheep.position.set(-3.2 + s * 1.4, 0, 1.15);
    const body = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.28, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, flatShading: true })
    );
    body.position.y = 0.34;
    sheep.add(body);
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.18, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
    );
    head.position.set(0.2, 0.42, 0);
    sheep.add(head);
    signGroup.add(sheep);
  }

  scene.add(signGroup);
  tagClickable(signGroup, 'school_sign', clickableTargets);

  // Entrance Gate (ประตูทางเข้า straddling West Road at x = -30.5)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(-30.5, 0, 36.5);
  const cyanPillarMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.6 });

  [-3.2, 3.2].forEach((gx) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.85, 3.6, 0.85), cyanPillarMat);
    pillar.position.set(gx, 1.8, 0);
    pillar.castShadow = true;
    gateGroup.add(pillar);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.28, 1.1), whiteTrimMat);
    cap.position.set(gx, 3.7, 0);
    gateGroup.add(cap);

    const finial = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.5 })
    );
    finial.position.set(gx, 4.05, 0);
    gateGroup.add(finial);
  });

  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 0.55), cyanPillarMat);
  archBeam.position.set(0, 3.55, 0);
  gateGroup.add(archBeam);

  scene.add(gateGroup);
  tagClickable(gateGroup, 'gate', clickableTargets);

  // Basketball Court (สนามบาสเก็ตบอล - Directly inside the front fence!)
  const bballGroup = new THREE.Group();
  bballGroup.position.set(0, 0, 28.5);

  const courtSlab = new THREE.Mesh(
    new THREE.BoxGeometry(19, 0.08, 11.2),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 })
  );
  courtSlab.position.y = 0.04;
  courtSlab.receiveShadow = true;
  bballGroup.add(courtSlab);

  const courtSurface = new THREE.Mesh(
    new THREE.PlaneGeometry(18.2, 10.4),
    new THREE.MeshStandardMaterial({
      map: texBasketball,
      roughness: 0.8,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  courtSurface.rotation.x = -Math.PI / 2;
  courtSurface.position.y = 0.09;
  courtSurface.receiveShadow = true;
  bballGroup.add(courtSurface);

  const hoopMetalMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.75, roughness: 0.3 });
  const backboardMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4, metalness: 0.3 });
  const netMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9, wireframe: true });

  [-1, 1].forEach((dir) => {
    const hoop = new THREE.Group();
    hoop.position.set(dir * 8.8, 0, 0);
    hoop.rotation.y = dir === -1 ? 0 : Math.PI;

    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 3.3, 8), hoopMetalMat);
    stand.position.set(-0.5, 1.65, 0);
    stand.castShadow = true;
    hoop.add(stand);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.11, 0.11), hoopMetalMat);
    arm.position.set(-0.15, 3.2, 0);
    hoop.add(arm);

    const board = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, 1.6), backboardMat);
    board.position.set(0.26, 3.35, 0);
    board.castShadow = true;
    hoop.add(board);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.035, 8, 16), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0.58, 3.05, 0);
    hoop.add(rim);

    const net = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.13, 0.42, 10, 2, true), netMat);
    net.position.set(0.58, 2.82, 0);
    hoop.add(net);

    bballGroup.add(hoop);
  });

  scene.add(bballGroup);
  tagClickable(bballGroup, 'basketball', clickableTargets);

  // Football Field (สนามฟุตบอล - Behind Basketball Court, South of Cross-Road)
  const footballGroup = new THREE.Group();
  footballGroup.position.set(0, 0, 13.5);

  const grassPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(25, 16),
    new THREE.MeshStandardMaterial({
      map: texSoccer,
      roughness: 0.9,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  grassPlane.rotation.x = -Math.PI / 2;
  grassPlane.position.y = 0.03;
  grassPlane.receiveShadow = true;
  footballGroup.add(grassPlane);

  const goalPostMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.2 });
  const goalNetMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.85,
    wireframe: true,
    transparent: true,
    opacity: 0.75,
  });

  [-7.2, 7.2].forEach((gz) => {
    const goal = new THREE.Group();
    goal.position.set(0, 0, gz);
    if (gz < 0) goal.rotation.y = Math.PI;

    [-2.2, 2.2].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.0, 8), goalPostMat);
      post.position.set(px, 1.0, 0);
      post.castShadow = true;
      goal.add(post);
    });
    const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4.5, 8), goalPostMat);
    crossbar.rotation.z = Math.PI / 2;
    crossbar.position.set(0, 2.0, 0);
    goal.add(crossbar);

    const netBox = new THREE.Mesh(new THREE.BoxGeometry(4.3, 1.9, 1.1), goalNetMat);
    netBox.position.set(0, 0.96, 0.58);
    goal.add(netBox);

    footballGroup.add(goal);
  });

  // Students playing soccer & animated soccer ball on the field (มีนักเรียนกำลังเตะบอลในสนามบอล)
  const playerSpecs: {
    x: number;
    z: number;
    shirt: number;
    shorts: number;
    phase: number;
    isKeeper: boolean;
  }[] = [
    { x: 0, z: -6.2, shirt: 0x0ea5e9, shorts: 0x0f172a, phase: 0.2, isKeeper: true },
    { x: 0, z: 6.2, shirt: 0xf97316, shorts: 0x0f172a, phase: 1.9, isKeeper: true },
    { x: -3.6, z: -2.6, shirt: 0xfacc15, shorts: 0x1e3a8a, phase: 0.0, isKeeper: false },
    { x: 3.4, z: -1.8, shirt: 0xfacc15, shorts: 0x1e3a8a, phase: 1.4, isKeeper: false },
    { x: -0.9, z: 0.5, shirt: 0xfacc15, shorts: 0x1e3a8a, phase: 2.6, isKeeper: false },
    { x: 3.8, z: 2.4, shirt: 0xef4444, shorts: 0x1e293b, phase: 0.8, isKeeper: false },
    { x: -3.8, z: 2.6, shirt: 0xef4444, shorts: 0x1e293b, phase: 2.1, isKeeper: false },
    { x: 1.1, z: -0.4, shirt: 0xef4444, shorts: 0x1e293b, phase: 3.4, isKeeper: false },
  ];

  playerSpecs.forEach((p) => {
    const { group, leftLeg, rightLeg } = createLowPolyStudent(p.shirt, p.shorts);
    group.position.set(p.x, 0.04, p.z);
    footballGroup.add(group);
    soccerPlayers.push({
      group,
      leftLeg,
      rightLeg,
      baseX: p.x,
      baseZ: p.z,
      phase: p.phase,
      isKeeper: p.isKeeper,
    });
  });

  soccerBall = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.24, 1),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45, flatShading: true })
  );
  soccerBall.position.set(0, 0.26, 0);
  soccerBall.castShadow = true;
  footballGroup.add(soccerBall);

  scene.add(footballGroup);
  tagClickable(footballGroup, 'football', clickableTargets);

  // ---------------------------------------------------------------------------
  // 3. CENTRAL ZONE: VOLLEYBALL (PERPENDICULAR), FLAGPOLE, MAIN 2-STORY, KHOK NONG NA, CANTEEN, MULTIPURPOSE + 2 TOILETS
  // ---------------------------------------------------------------------------
  const volleyGroup = new THREE.Group();
  volleyGroup.position.set(0, 0, -9);
  volleyGroup.rotation.y = Math.PI / 2;

  const volleySlab = new THREE.Mesh(
    new THREE.BoxGeometry(17.1, 0.05, 10.2),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.88 })
  );
  volleySlab.position.y = 0.025;
  volleySlab.receiveShadow = true;
  volleyGroup.add(volleySlab);

  const volleySurface = new THREE.Mesh(
    new THREE.PlaneGeometry(16.5, 9.6),
    new THREE.MeshStandardMaterial({
      map: texVolleyball,
      roughness: 0.8,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  volleySurface.rotation.x = -Math.PI / 2;
  volleySurface.position.y = 0.06;
  volleySurface.receiveShadow = true;
  volleyGroup.add(volleySurface);

  [-4.3, 4.3].forEach((vz) => {
    const vPole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.45, 8), poleMat);
    vPole.position.set(0, 1.22, vz);
    vPole.castShadow = true;
    volleyGroup.add(vPole);
  });
  const vNet = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 0.95), goalNetMat);
  vNet.rotation.y = Math.PI / 2;
  vNet.position.set(0, 1.9, 0);
  volleyGroup.add(vNet);

  const vSignPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.4, 6), poleMat);
  vSignPole.position.set(-7.5, 0.7, 5.4);
  volleyGroup.add(vSignPole);
  const vSignFace = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.65, 0.08),
    new THREE.MeshStandardMaterial({ map: texVolleySign, roughness: 0.6 })
  );
  vSignFace.position.set(-7.5, 1.45, 5.4);
  vSignFace.rotation.y = -Math.PI / 2;
  volleyGroup.add(vSignFace);

  scene.add(volleyGroup);
  tagClickable(volleyGroup, 'volleyball', clickableTargets);

  // Flagpole & Blue Assembly Apron (เสาธงชาติ)
  const flagpoleGroup = new THREE.Group();
  flagpoleGroup.position.set(-2, 0, -22);

  const assemblyCourt = new THREE.Mesh(
    new THREE.BoxGeometry(20, 0.06, 8.5),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.78 })
  );
  assemblyCourt.position.set(0, 0.03, 0);
  assemblyCourt.receiveShadow = true;
  flagpoleGroup.add(assemblyCourt);

  const brickMat = new THREE.MeshStandardMaterial({ color: 0xc26d3d, roughness: 0.85, flatShading: true });
  [
    [4.4, 0.32, 3.0, 0.16],
    [3.4, 0.32, 2.2, 0.48],
    [2.4, 0.34, 1.5, 0.81],
  ].forEach(([w, h, d, y]) => {
    const tier = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), brickMat);
    tier.position.y = y;
    tier.castShadow = true;
    flagpoleGroup.add(tier);
  });

  const mainPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 11.5, 10), poleMat);
  mainPole.position.y = 6.7;
  mainPole.castShadow = true;
  flagpoleGroup.add(mainPole);

  const goldenFinial = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 })
  );
  goldenFinial.position.y = 12.55;
  flagpoleGroup.add(goldenFinial);

  const { mesh: mainThaiFlag, flagData: mainFlagData } = createWavingFlagMesh(
    2.4,
    1.5,
    thaiFlagMat,
    0,
    0.16
  );
  mainThaiFlag.position.set(0.06, 11.55, 0);
  flagpoleGroup.add(mainThaiFlag);
  wavingFlags.push(mainFlagData);

  [-1.6, -1.1, -0.6, 0.6, 1.1, 1.6].forEach((fx, idx) => {
    const sPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 4.4, 6), poleMat);
    sPole.position.set(fx, 2.8, 0.35);
    flagpoleGroup.add(sPole);

    const { mesh: yFlag, flagData } = createWavingFlagMesh(0.95, 0.62, royalFlagMat, idx * 0.7 + 1, 0.08);
    yFlag.position.set(fx, 4.55, 0.35);
    flagpoleGroup.add(yFlag);
    wavingFlags.push(flagData);
  });

  scene.add(flagpoleGroup);
  tagClickable(flagpoleGroup, 'flagpole', clickableTargets);

  // Main 2-Story Building with Blue Roof (อาคารเรียนหลัก 2 ชั้น หลังคาสีฟ้า)
  const mainBldg = new THREE.Group();
  mainBldg.position.set(-2, 0, -34);

  const mintWallMat = new THREE.MeshStandardMaterial({ color: 0x9de4b1, roughness: 0.78 });
  const creamWallMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });
  const greenTrimMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.65 });
  const blueRoofMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.45,
    metalness: 0.15,
    flatShading: true,
  });

  const bldgBase = new THREE.Mesh(new THREE.BoxGeometry(28.5, 0.5, 9.2), concreteMat);
  bldgBase.position.y = 0.25;
  bldgBase.receiveShadow = true;
  mainBldg.add(bldgBase);

  const stairs = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.45, 1.4), brickMat);
  stairs.position.set(-4.5, 0.225, 4.9);
  stairs.castShadow = true;
  mainBldg.add(stairs);

  const bldgBody = new THREE.Mesh(new THREE.BoxGeometry(27.5, 7.2, 7.2), mintWallMat);
  bldgBody.position.set(0, 4.1, -0.6);
  bldgBody.castShadow = true;
  bldgBody.receiveShadow = true;
  mainBldg.add(bldgBody);

  const leftWhiteWall = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.4, 0.25), creamWallMat);
  leftWhiteWall.position.set(-9.9, 2.2, 3.05);
  mainBldg.add(leftWhiteWall);

  const wallSignMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 2.1),
    new THREE.MeshStandardMaterial({ map: texWallSign, roughness: 0.5 })
  );
  wallSignMesh.position.set(-9.9, 2.45, 3.2);
  mainBldg.add(wallSignMesh);

  [-1.2, 0.4].forEach((dz) => {
    const dish = createSatelliteDish(0x2563eb);
    dish.position.set(-14.1, 4.1, dz);
    dish.rotation.z = Math.PI / 2;
    mainBldg.add(dish);
  });

  const giraffe = createCuteAnimalStatue(0xfbbf24, 0x92400e, true);
  giraffe.position.set(-12.2, 0.5, 4.0);
  mainBldg.add(giraffe);
  const zebra = createCuteAnimalStatue(0xf8fafc, 0x1e293b, false);
  zebra.position.set(-6.9, 0.5, 4.0);
  mainBldg.add(zebra);

  const groundAwning = new THREE.Mesh(
    new THREE.BoxGeometry(28.2, 0.16, 2.6),
    new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.55 })
  );
  groundAwning.position.set(0, 3.85, 3.9);
  groundAwning.rotation.x = 0.14;
  groundAwning.castShadow = true;
  mainBldg.add(groundAwning);

  const balconySlab = new THREE.Mesh(new THREE.BoxGeometry(27.8, 0.28, 2.2), mintWallMat);
  balconySlab.position.set(0, 4.15, 3.6);
  mainBldg.add(balconySlab);

  const balconyRail = new THREE.Mesh(new THREE.BoxGeometry(27.6, 0.95, 0.16), greenTrimMat);
  balconyRail.position.set(0, 4.75, 4.62);
  mainBldg.add(balconyRail);

  for (let cx = -13; cx <= 13; cx += 5.2) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 7.2, 0.32), mintWallMat);
    col.position.set(cx, 4.1, 4.55);
    col.castShadow = true;
    mainBldg.add(col);
  }

  for (let i = 0; i < 4; i++) {
    const wx = -3.8 + i * 4.9;
    const gDoor = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 0.15), greenTrimMat);
    gDoor.position.set(wx - 1.0, 1.6, 3.05);
    mainBldg.add(gDoor);

    const gWin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.4, 0.15), campusWinMat);
    gWin.position.set(wx + 1.0, 2.1, 3.05);
    mainBldg.add(gWin);

    const uWin = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.5, 0.15), campusWinMat);
    uWin.position.set(wx, 6.0, 3.05);
    mainBldg.add(uWin);

    const bWin1 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 0.15), campusWinMat);
    bWin1.position.set(wx - 2.0, 2.2, -4.25);
    mainBldg.add(bWin1);

    const bWin2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 0.15), campusWinMat);
    bWin2.position.set(wx - 2.0, 6.0, -4.25);
    mainBldg.add(bWin2);
  }

  const roofWidth = 29.8;
  const roofDepth = 10.6;
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-roofDepth / 2, 0);
  roofShape.lineTo(0, 2.75);
  roofShape.lineTo(roofDepth / 2, 0);
  roofShape.closePath();

  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: roofWidth, bevelEnabled: false });
  roofGeo.rotateY(Math.PI / 2);
  roofGeo.translate(-roofWidth / 2, 7.68, 0.1);
  const blueRoof = new THREE.Mesh(roofGeo, blueRoofMat);
  blueRoof.castShadow = true;
  mainBldg.add(blueRoof);

  const fascia = new THREE.Mesh(new THREE.BoxGeometry(30.0, 0.24, 10.8), whiteTrimMat);
  fascia.position.set(0, 7.65, 0.1);
  mainBldg.add(fascia);

  scene.add(mainBldg);
  tagClickable(mainBldg, 'main_building', clickableTargets);

  // Khok Nong Na Model right behind Main Building (โคกหนองนาด้านหลังอาคารเรียน)
  const khokGroup = new THREE.Group();
  khokGroup.position.set(-2, 0, -49);

  const knSoil = new THREE.Mesh(
    new THREE.BoxGeometry(34, 0.08, 16),
    new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.95 })
  );
  knSoil.position.y = 0.04;
  knSoil.receiveShadow = true;
  khokGroup.add(knSoil);

  const pondBank = new THREE.Mesh(
    new THREE.CylinderGeometry(5.6, 6.2, 0.25, 10),
    new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.9, flatShading: true })
  );
  pondBank.scale.set(1.3, 1, 0.9);
  pondBank.position.set(5.5, 0.12, -1);
  khokGroup.add(pondBank);

  const pondWater = new THREE.Mesh(
    new THREE.CylinderGeometry(4.9, 4.9, 0.18, 10),
    new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.15, metalness: 0.25 })
  );
  pondWater.scale.set(1.28, 1, 0.88);
  pondWater.position.set(5.5, 0.18, -1);
  khokGroup.add(pondWater);

  const mound = new THREE.Mesh(
    new THREE.ConeGeometry(4.8, 1.9, 8),
    new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.9, flatShading: true })
  );
  mound.position.set(-10.5, 0.95, -2.5);
  mound.receiveShadow = true;
  khokGroup.add(mound);

  const moundTree = createLowPolyTree(2.4, 2.0, 0x22c55e);
  moundTree.position.set(-10.5, 1.5, -2.5);
  khokGroup.add(moundTree);

  const palm1 = createPalmTree(3.2);
  palm1.position.set(-13.5, 0, 2.2);
  khokGroup.add(palm1);

  const riceBedMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.85, flatShading: true });
  for (let b = 0; b < 3; b++) {
    const bed = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.45, 1.4), riceBedMat);
    bed.position.set(-3.2, 0.28, -3.5 + b * 2.5);
    bed.castShadow = true;
    khokGroup.add(bed);
  }

  const nursery = new THREE.Group();
  nursery.position.set(-10.5, 0, 4.2);
  [-1.8, 1.8].forEach((px) => {
    [-1.6, 1.6].forEach((pz) => {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 })
      );
      post.position.set(px, 1.2, pz);
      nursery.add(post);
    });
  });
  const shadeNet = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.12, 3.8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
  );
  shadeNet.position.y = 2.4;
  shadeNet.castShadow = true;
  nursery.add(shadeNet);
  khokGroup.add(nursery);

  const knSignPoleL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), poleMat);
  knSignPoleL.position.set(-1.6, 1.2, 5.2);
  khokGroup.add(knSignPoleL);
  const knSignPoleR = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), poleMat);
  knSignPoleR.position.set(1.6, 1.2, 5.2);
  khokGroup.add(knSignPoleR);
  const knBoard = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 1.5, 0.16),
    new THREE.MeshStandardMaterial({ map: texKhokSign, roughness: 0.65 })
  );
  knBoard.position.set(0, 2.0, 5.2);
  knBoard.castShadow = true;
  khokGroup.add(knBoard);

  scene.add(khokGroup);
  tagClickable(khokGroup, 'khok_nong_na', clickableTargets);

  // Canteen (โรงอาหาร) - Behind Khok Nong Na!
  const canteenGroup = new THREE.Group();
  canteenGroup.position.set(-2, 0, -64);

  const canteenBase = new THREE.Mesh(new THREE.BoxGeometry(12.5, 0.35, 7.6), concreteMat);
  canteenBase.position.y = 0.175;
  canteenGroup.add(canteenBase);

  const canteenBody = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 3.2, 6.6),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.82 })
  );
  canteenBody.position.y = 1.95;
  canteenBody.castShadow = true;
  canteenGroup.add(canteenBody);

  [-3.2, 0, 3.2].forEach((cx) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 0.18), campusWinMat);
    win.position.set(cx, 2.2, 3.3);
    canteenGroup.add(win);
  });

  const canteenSign = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 1.2),
    new THREE.MeshStandardMaterial({ map: texCanteenSign, roughness: 0.55 })
  );
  canteenSign.position.set(0, 3.1, 3.35);
  canteenGroup.add(canteenSign);

  const canteenRoof = new THREE.Mesh(
    new THREE.ConeGeometry(8.2, 1.9, 4),
    new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.55, flatShading: true })
  );
  canteenRoof.rotation.y = Math.PI / 4;
  canteenRoof.scale.set(1.2, 1, 0.85);
  canteenRoof.position.y = 4.45;
  canteenRoof.castShadow = true;
  canteenGroup.add(canteenRoof);

  scene.add(canteenGroup);
  tagClickable(canteenGroup, 'canteen', clickableTargets);

  // Parking Garage beside Canteen on Left/West Fence Side (โรงจอดรถอยู่ติดกับโรงอาหารฝั่งซ้าย)
  const parkingGroup = new THREE.Group();
  parkingGroup.position.set(-17.5, 0, -64);

  const parkSlab = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.16, 6.8), concreteMat);
  parkSlab.position.y = 0.08;
  parkSlab.receiveShadow = true;
  parkingGroup.add(parkSlab);

  // Walkway connecting to Canteen (right) and driveway apron to West Road (left)
  const parkCanteenLink = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.06, 3.2), roadConcreteMat);
  parkCanteenLink.position.set(7.5, 0.03, 0);
  parkCanteenLink.receiveShadow = true;
  parkingGroup.add(parkCanteenLink);

  const parkRoadApron = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.06, 6.2), roadConcreteMat);
  parkRoadApron.position.set(-7.8, 0.03, 0);
  parkRoadApron.receiveShadow = true;
  parkingGroup.add(parkRoadApron);

  const parkPostMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 });
  [-5.0, 0, 5.0].forEach((px) => {
    [-2.9, 2.9].forEach((pz) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 3.1, 8), parkPostMat);
      col.position.set(px, 1.55, pz);
      col.castShadow = true;
      parkingGroup.add(col);
    });
  });

  const parkRoof = new THREE.Mesh(
    new THREE.BoxGeometry(12.2, 0.18, 7.6),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.48, metalness: 0.2 })
  );
  parkRoof.position.y = 3.2;
  parkRoof.rotation.x = 0.08;
  parkRoof.castShadow = true;
  parkingGroup.add(parkRoof);

  const parkSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.85),
    new THREE.MeshStandardMaterial({ map: texParkingSign, roughness: 0.55 })
  );
  parkSign.position.set(0, 2.95, 3.55);
  parkingGroup.add(parkSign);

  // Parked Teacher Cars & Motorbikes under the roof
  const parkedCar1 = createLowPolyVehicle('sedan', 0xe2e8f0, sharedHeadlightMat, sharedTaillightMat);
  parkedCar1.position.set(-3.2, 0.16, 0);
  parkedCar1.rotation.y = Math.PI / 2;
  parkingGroup.add(parkedCar1);

  const parkedCar2 = createLowPolyVehicle('pickup', 0x0f766e, sharedHeadlightMat, sharedTaillightMat);
  parkedCar2.position.set(0.2, 0.16, 0);
  parkedCar2.rotation.y = Math.PI / 2;
  parkingGroup.add(parkedCar2);

  [3.0, 4.1].forEach((mx, idx) => {
    const bike = createLowPolyVehicle('motorbike', idx === 0 ? 0xef4444 : 0x3b82f6, sharedHeadlightMat, sharedTaillightMat);
    bike.position.set(mx, 0.16, 0.3);
    bike.rotation.y = Math.PI / 2;
    parkingGroup.add(bike);
  });

  scene.add(parkingGroup);
  tagClickable(parkingGroup, 'parking_garage', clickableTargets);

  // Multipurpose Hall (อาคารอเนกประสงค์) - Following after Khok Nong Na & Canteen
  const hallGroup = new THREE.Group();
  hallGroup.position.set(-2, 0, -78);

  const hallBase = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.35, 10.6), concreteMat);
  hallBase.position.y = 0.175;
  hallGroup.add(hallBase);

  const hallBody = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, 4.0, 9.6),
    new THREE.MeshStandardMaterial({ color: 0x99f6e4, roughness: 0.8 })
  );
  hallBody.position.y = 2.35;
  hallBody.castShadow = true;
  hallGroup.add(hallBody);

  const shutter = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 2.6, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.55, roughness: 0.4 })
  );
  shutter.position.set(0, 1.65, 4.82);
  hallGroup.add(shutter);

  const hallBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 1.3),
    new THREE.MeshStandardMaterial({ map: texHallSign, roughness: 0.5 })
  );
  hallBanner.position.set(0, 3.65, 4.85);
  hallGroup.add(hallBanner);

  [-3.2, 0, 3.2].forEach((hz) => {
    const sWinL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.6, 2.2), campusWinMat);
    sWinL.position.set(-5.7, 2.6, hz);
    hallGroup.add(sWinL);
    const sWinR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.6, 2.2), campusWinMat);
    sWinR.position.set(5.7, 2.6, hz);
    hallGroup.add(sWinR);
  });

  const hallRoofShape = new THREE.Shape();
  hallRoofShape.moveTo(-6.2, 0);
  hallRoofShape.lineTo(0, 2.1);
  hallRoofShape.lineTo(6.2, 0);
  hallRoofShape.closePath();
  const hallRoofGeo = new THREE.ExtrudeGeometry(hallRoofShape, { depth: 11.2, bevelEnabled: false });
  hallRoofGeo.translate(0, 4.35, -5.6);
  const hallRoof = new THREE.Mesh(
    hallRoofGeo,
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5, flatShading: true })
  );
  hallRoof.castShadow = true;
  hallGroup.add(hallRoof);

  scene.add(hallGroup);
  tagClickable(hallGroup, 'multipurpose', clickableTargets);

  const toiletWallMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.78 });
  const toiletDoorMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.65 });
  const toiletRoofMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.5 });

  const createToiletBlock = () => {
    const tb = new THREE.Group();

    const tBase = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.25, 5.2), concreteMat);
    tBase.position.y = 0.125;
    tb.add(tBase);

    const tWall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.6, 4.8), toiletWallMat);
    tWall.position.y = 1.55;
    tWall.castShadow = true;
    tb.add(tWall);

    [-0.9, 0.9].forEach((dx) => {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.8, 0.15), toiletDoorMat);
      door.position.set(dx, 1.15, 2.42);
      tb.add(door);
    });

    const tRoof = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.22, 5.4), toiletRoofMat);
    tRoof.position.y = 2.95;
    tRoof.rotation.x = 0.08;
    tRoof.castShadow = true;
    tb.add(tRoof);

    return tb;
  };

  // Single Toilet Block centered behind Multipurpose Hall (เหลือด้านหลังอาคารอเนกประสงค์ 1 หลัง)
  const hallToiletsGroup = new THREE.Group();

  const hallToiletsApron = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.05, 2.4), roadConcreteMat);
  hallToiletsApron.position.set(-2, 0.025, -86.6);
  hallToiletsApron.receiveShadow = true;
  hallToiletsGroup.add(hallToiletsApron);

  const rearHallToilet = createToiletBlock();
  rearHallToilet.position.set(-2, 0, -89.5);
  hallToiletsGroup.add(rearHallToilet);

  scene.add(hallToiletsGroup);
  tagClickable(hallToiletsGroup, 'toilets_hall', clickableTargets);

  // Additional Toilet Block on the Right Side of Multipurpose Hall (เพิ่มห้องน้ำข้างอาคารอเนกประสงค์ฝั่งขวา)
  const rightHallToiletGroup = new THREE.Group();
  rightHallToiletGroup.position.set(8.2, 0, -78);

  const rightHallToiletLink = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.05, 3.2), roadConcreteMat);
  rightHallToiletLink.position.set(-3.1, 0.025, 0);
  rightHallToiletLink.receiveShadow = true;
  rightHallToiletGroup.add(rightHallToiletLink);

  const rightHallToilet = createToiletBlock();
  rightHallToiletGroup.add(rightHallToilet);

  scene.add(rightHallToiletGroup);
  tagClickable(rightHallToiletGroup, 'hall_toilet_right', clickableTargets);

  // ---------------------------------------------------------------------------
  // 4. WEST ZONE (INSIDE ROAD FENCE): ศาลพระภูมิ -> แท้งน้ำ -> ซุ้มพระ -> อาคารอนุบาล -> บ้านชาวบ้าน
  // ---------------------------------------------------------------------------
  const shrineWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 });
  const shrineGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.7,
    roughness: 0.25,
    flatShading: true,
  });
  const skyTileMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.35 });

  // 4.1 Spirit House (ศาลพระภูมิ - Photo 1 foreground-left & Photo 2 bottom-left!)
  const spiritGroup = new THREE.Group();
  spiritGroup.position.set(-40.5, 0, 31);

  const spStep1 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.26, 3.4), skyTileMat);
  spStep1.position.y = 0.13;
  spStep1.receiveShadow = true;
  spiritGroup.add(spStep1);

  const spStep2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.26, 2.6), skyTileMat);
  spStep2.position.y = 0.39;
  spStep2.receiveShadow = true;
  spiritGroup.add(spStep2);

  // Spirit house pedestal & mini Thai pavilion
  const spPost = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 1.45, 8), shrineWhiteMat);
  spPost.position.set(-0.35, 1.24, -0.2);
  spPost.castShadow = true;
  spiritGroup.add(spPost);

  const spDeck = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 1.1), shrineWhiteMat);
  spDeck.position.set(-0.35, 1.98, -0.2);
  spiritGroup.add(spDeck);

  const spHouseBody = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.72), shrineGoldMat);
  spHouseBody.position.set(-0.35, 2.4, -0.2);
  spHouseBody.castShadow = true;
  spiritGroup.add(spHouseBody);

  const spRoof = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.7, 4), shrineGoldMat);
  spRoof.rotation.y = Math.PI / 4;
  spRoof.position.set(-0.35, 3.1, -0.2);
  spiritGroup.add(spRoof);

  const spSpire = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.5, 6), shrineGoldMat);
  spSpire.position.set(-0.35, 3.62, -0.2);
  spiritGroup.add(spSpire);

  // Small marble offering table next to spirit house (Photo 1 left)
  const spTablePost = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.9, 6), shrineWhiteMat);
  spTablePost.position.set(0.62, 0.97, 0.45);
  spiritGroup.add(spTablePost);
  const spTableTop = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.1, 0.85), shrineWhiteMat);
  spTableTop.position.set(0.62, 1.44, 0.45);
  spiritGroup.add(spTableTop);

  scene.add(spiritGroup);
  tagClickable(spiritGroup, 'spirit_house', clickableTargets);

  // 4.2 Twin White Cylindrical Water Tanks under Gable Shed (แท้งน้ำ - Photo 1, 2 & 3!)
  const towerGroup = new THREE.Group();
  towerGroup.position.set(-43.5, 0, 19.5);

  const tankSlab = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.24, 4.6), concreteMat);
  tankSlab.position.y = 0.12;
  tankSlab.receiveShadow = true;
  towerGroup.add(tankSlab);

  const tankWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.78 });
  [-1.35, 1.35].forEach((tx) => {
    const tankCyl = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 2.95, 14), tankWhiteMat);
    tankCyl.position.set(tx, 1.72, 0);
    tankCyl.castShadow = true;
    tankCyl.receiveShadow = true;
    towerGroup.add(tankCyl);
  });

  // Metal shed posts & corrugated gable roof sheltering the two tanks (Photo 1 & 2)
  const shedPoleMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 });
  [-2.9, 2.9].forEach((px) => {
    [-1.9, 1.9].forEach((pz) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.25, 6), shedPoleMat);
      post.position.set(px, 1.72, pz);
      towerGroup.add(post);
    });
  });

  const shedRoofShape = new THREE.Shape();
  shedRoofShape.moveTo(-3.4, 0);
  shedRoofShape.lineTo(0, 1.15);
  shedRoofShape.lineTo(3.4, 0);
  shedRoofShape.closePath();
  const shedRoofGeo = new THREE.ExtrudeGeometry(shedRoofShape, { depth: 4.8, bevelEnabled: false });
  shedRoofGeo.translate(0, 3.25, -2.4);
  const shedRoof = new THREE.Mesh(
    shedRoofGeo,
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.4, roughness: 0.55, flatShading: true })
  );
  shedRoof.castShadow = true;
  towerGroup.add(shedRoof);

  scene.add(towerGroup);
  tagClickable(towerGroup, 'water_tower', clickableTargets);

  // 4.3 Buddha Shrine (ซุ้มพระ - Photo 1 right-center & Photo 4 behind cyan fence!)
  const shrineGroup = new THREE.Group();
  shrineGroup.position.set(-38.5, 0, 12.5);

  const blueTileBase = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.35, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 })
  );
  blueTileBase.position.y = 0.175;
  shrineGroup.add(blueTileBase);

  [
    [3.1, 0.35, 3.1, 0.52],
    [2.5, 0.35, 2.5, 0.87],
  ].forEach(([w, h, d, y]) => {
    const step = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), shrineWhiteMat);
    step.position.y = y;
    step.castShadow = true;
    shrineGroup.add(step);
  });

  [
    [-0.95, -0.95],
    [0.95, -0.95],
    [-0.95, 0.95],
    [0.95, 0.95],
  ].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.9, 0.24), shrineWhiteMat);
    col.position.set(cx, 2.0, cz);
    col.castShadow = true;
    shrineGroup.add(col);
    const goldCap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.3, 0.32), shrineGoldMat);
    goldCap.position.set(cx, 2.85, cz);
    shrineGroup.add(goldCap);
  });

  const sRoof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.1, 4), shrineWhiteMat);
  sRoof.rotation.y = Math.PI / 4;
  sRoof.position.y = 3.5;
  sRoof.castShadow = true;
  shrineGroup.add(sRoof);

  const sSpire = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.3, 6), shrineGoldMat);
  sSpire.position.y = 4.6;
  shrineGroup.add(sSpire);

  const buddhaMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    metalness: 0.75,
    roughness: 0.25,
    emissive: new THREE.Color(0xf59e0b),
    emissiveIntensity: 0.15,
    flatShading: true,
  });
  windowMaterials.push(buddhaMat);

  const buddhaBody = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.85, 7), buddhaMat);
  buddhaBody.position.y = 1.65;
  shrineGroup.add(buddhaBody);
  const buddhaHead = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), buddhaMat);
  buddhaHead.position.y = 2.2;
  shrineGroup.add(buddhaHead);

  scene.add(shrineGroup);
  tagClickable(shrineGroup, 'shrine', clickableTargets);

  // 4.4 Kindergarten Building (อาคารอนุบาล - Blue building behind Water Tanks & Shrine, inside West fence!)
  const kinderGroup = new THREE.Group();
  kinderGroup.position.set(-44.5, 0, 1.5);
  kinderGroup.rotation.y = Math.PI / 2;

  const kPlinth = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.45, 7.6), concreteMat);
  kPlinth.position.y = 0.225;
  kinderGroup.add(kPlinth);

  const kBlueWallMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.75 });
  const kBody = new THREE.Mesh(new THREE.BoxGeometry(15.6, 3.2, 5.4), kBlueWallMat);
  kBody.position.set(0, 2.05, -0.5);
  kBody.castShadow = true;
  kinderGroup.add(kBody);

  const kRail = new THREE.Mesh(
    new THREE.BoxGeometry(15.4, 0.85, 0.15),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.6 })
  );
  kRail.position.set(0, 0.9, 3.1);
  kinderGroup.add(kRail);

  for (let kx = -6.4; kx <= 6.4; kx += 3.2) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.2, 8), kBlueWallMat);
    col.position.set(kx, 2.05, 3.1);
    col.castShadow = true;
    kinderGroup.add(col);
  }

  for (let i = -1; i <= 1; i++) {
    const kWin = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.3, 0.15), campusWinMat);
    kWin.position.set(i * 4.5, 2.15, 2.22);
    kinderGroup.add(kWin);
  }

  const kRoofShape = new THREE.Shape();
  kRoofShape.moveTo(-4.4, 0);
  kRoofShape.lineTo(0, 1.9);
  kRoofShape.lineTo(4.4, 0);
  kRoofShape.closePath();
  const kRoofGeo = new THREE.ExtrudeGeometry(kRoofShape, { depth: 17.2, bevelEnabled: false });
  kRoofGeo.rotateY(Math.PI / 2);
  kRoofGeo.translate(-8.6, 3.65, 0.1);
  const kRoof = new THREE.Mesh(
    kRoofGeo,
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.45, flatShading: true })
  );
  kRoof.castShadow = true;
  kinderGroup.add(kRoof);

  const greenNetCanopy = new THREE.Mesh(
    new THREE.BoxGeometry(8.5, 0.1, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.85, transparent: true, opacity: 0.88 })
  );
  greenNetCanopy.position.set(4.5, 3.1, 4.4);
  kinderGroup.add(greenNetCanopy);

  // Palm tree right next to Kindergarten & Shrine (Photo 1 & 4)
  const kinderPalm = createPalmTree(5.4);
  kinderPalm.position.set(-7.2, 0, 4.5);
  kinderGroup.add(kinderPalm);

  scene.add(kinderGroup);
  tagClickable(kinderGroup, 'kindergarten', clickableTargets);

  // 4.5 Villager Houses & Garden Sign along West Road (บ้านชาวบ้าน)
  const villagerGroup = new THREE.Group();
  [
    [-46.5, -18, 0xfef2f2, 0xea580c],
    [-46.5, -36, 0xfefce8, 0x0d9488],
    [-60, 22, 0xf0fdf4, 0x2563eb],
  ].forEach(([hx, hz, wallHex, roofHex]) => {
    const house = new THREE.Group();
    house.position.set(hx as number, 0, hz as number);

    const hBody = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 3.0, 7.2),
      new THREE.MeshStandardMaterial({ color: wallHex as number, roughness: 0.82 })
    );
    hBody.position.y = 1.5;
    hBody.castShadow = true;
    house.add(hBody);

    const hWin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.2, 2.4), campusWinMat);
    hWin.position.set(4.28, 1.8, 0);
    house.add(hWin);

    const hRoof = new THREE.Mesh(
      new THREE.ConeGeometry(6.8, 2.2, 4),
      new THREE.MeshStandardMaterial({ color: roofHex as number, roughness: 0.55, flatShading: true })
    );
    hRoof.rotation.y = Math.PI / 4;
    hRoof.position.y = 4.1;
    hRoof.castShadow = true;
    house.add(hRoof);

    const palm = createPalmTree(4.6);
    palm.position.set(4.8, 0, 4.5);
    house.add(palm);

    villagerGroup.add(house);
  });

  // Charming wooden garden sign outside South-West corner (Photo 4 left)
  const gardenSignPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.6, 6), poleMat);
  gardenSignPost.position.set(-44.5, 0.8, 38.2);
  villagerGroup.add(gardenSignPost);
  const gardenSignBoard = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 1.25, 0.14),
    new THREE.MeshStandardMaterial({ map: texGardenSign, roughness: 0.65 })
  );
  gardenSignBoard.position.set(-44.5, 1.75, 38.2);
  gardenSignBoard.castShadow = true;
  villagerGroup.add(gardenSignBoard);

  // Tropical shade trees behind West yard
  const westGardenTree = createLowPolyTree(4.2, 3.6, 0x15803d);
  westGardenTree.position.set(-53.5, 0, 29);
  villagerGroup.add(westGardenTree);

  scene.add(villagerGroup);
  tagClickable(villagerGroup, 'villager_houses', clickableTargets);

  // ---------------------------------------------------------------------------
  // 5. EAST ZONE: PLAYGROUND (สนามเด็กเล่น), SCHOOL SHOP (ร้านค้า), YELLOW-GREEN TOILET (ห้องน้ำ)
  // ---------------------------------------------------------------------------
  const playGroup = new THREE.Group();
  playGroup.position.set(19.5, 0, -12);

  const sandPad = new THREE.Mesh(
    new THREE.BoxGeometry(10.2, 0.06, 12.2),
    new THREE.MeshStandardMaterial({ color: 0xe7d3b0, roughness: 0.92 })
  );
  sandPad.position.y = 0.03;
  sandPad.receiveShadow = true;
  playGroup.add(sandPad);

  const slideTower = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 2.0, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.6 })
  );
  slideTower.position.set(-1.5, 1.0, -2.5);
  slideTower.castShadow = true;
  playGroup.add(slideTower);

  const tunnelDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 1.8, 8),
    new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 })
  );
  tunnelDrum.rotation.z = Math.PI / 2;
  tunnelDrum.position.set(0.2, 1.9, -2.5);
  playGroup.add(tunnelDrum);

  const slideChute = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 0.14, 3.0),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
  );
  slideChute.position.set(-1.5, 0.9, -0.3);
  slideChute.rotation.x = 0.58;
  playGroup.add(slideChute);

  const swingFrameMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.5 });
  [-1.6, 1.6].forEach((sx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.6, 6), swingFrameMat);
    leg.position.set(sx, 1.3, 2.5);
    playGroup.add(leg);
  });
  const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.5, 6), swingFrameMat);
  topBar.rotation.z = Math.PI / 2;
  topBar.position.set(0, 2.55, 2.5);
  playGroup.add(topBar);

  const tireColors = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x3b82f6];
  tireColors.forEach((tc, idx) => {
    const tire = new THREE.Mesh(
      new THREE.TorusGeometry(0.4, 0.14, 8, 12, Math.PI),
      new THREE.MeshStandardMaterial({ color: tc, roughness: 0.75 })
    );
    tire.position.set(2.4, 0.08, -2.2 + idx * 1.15);
    playGroup.add(tire);
  });

  const bblSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.7, 0.1),
    new THREE.MeshStandardMaterial({ map: texBblSign, roughness: 0.6 })
  );
  bblSign.position.set(-3.6, 1.2, 4.8);
  playGroup.add(bblSign);

  scene.add(playGroup);
  tagClickable(playGroup, 'playground', clickableTargets);

  // School Shop (ร้านค้า)
  const shopGroup = new THREE.Group();
  shopGroup.position.set(22.8, 0, -23);
  shopGroup.rotation.y = -Math.PI / 2;

  const shopBrickBase = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.9, 4.2),
    new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.85 })
  );
  shopBrickBase.position.y = 0.45;
  shopGroup.add(shopBrickBase);

  const shopBody = new THREE.Mesh(
    new THREE.BoxGeometry(5.4, 2.4, 4.0),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.82 })
  );
  shopBody.position.y = 2.1;
  shopBody.castShadow = true;
  shopGroup.add(shopBody);

  const shopWindow = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 0.18), campusWinMat);
  shopWindow.position.set(0, 1.85, 2.02);
  shopGroup.add(shopWindow);

  const shopBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.75),
    new THREE.MeshStandardMaterial({ map: texShopSign, roughness: 0.5 })
  );
  shopBanner.position.set(0, 2.85, 2.05);
  shopGroup.add(shopBanner);

  const shopRoof = new THREE.Mesh(
    new THREE.BoxGeometry(6.2, 0.2, 4.8),
    new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.6 })
  );
  shopRoof.position.y = 3.4;
  shopRoof.rotation.x = 0.1;
  shopRoof.castShadow = true;
  shopGroup.add(shopRoof);

  scene.add(shopGroup);
  tagClickable(shopGroup, 'school_shop', clickableTargets);

  // Split Toilet Block moved to East Zone beside School Shop (แบ่งห้องน้ำหลังอาคารอเนกประสงค์มาไว้ฝั่งขวา 1 หลัง)
  const eastToiletGroup = new THREE.Group();
  eastToiletGroup.position.set(21.8, 0, -32);

  const eastToiletBlock = createToiletBlock();
  eastToiletBlock.rotation.y = -Math.PI / 2;
  eastToiletGroup.add(eastToiletBlock);

  const eastToiletWalk = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.05, 4.4), roadConcreteMat);
  eastToiletWalk.position.set(-3.4, 0.025, 0);
  eastToiletWalk.receiveShadow = true;
  eastToiletGroup.add(eastToiletWalk);

  scene.add(eastToiletGroup);
  tagClickable(eastToiletGroup, 'toilet_east', clickableTargets);

  // Villager Houses behind 2-Story Main Building / East Fence Zone (มีบ้านคนอยู่หลังอาคารเรียน 2 ชั้น)
  const eastHousesGroup = new THREE.Group();
  [
    [38.5, -38, 0xf8fafc, 0x2563eb],
    [38.5, -52, 0xfef3c7, 0xea580c],
  ].forEach(([hx, hz, wallHex, roofHex]) => {
    const house = new THREE.Group();
    house.position.set(hx as number, 0, hz as number);

    const hPlinth = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.3, 8.0), concreteMat);
    hPlinth.position.y = 0.15;
    house.add(hPlinth);

    const hBody = new THREE.Mesh(
      new THREE.BoxGeometry(8.4, 3.1, 7.2),
      new THREE.MeshStandardMaterial({ color: wallHex as number, roughness: 0.82 })
    );
    hBody.position.y = 1.85;
    hBody.castShadow = true;
    house.add(hBody);

    const hWin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.3, 2.4), campusWinMat);
    hWin.position.set(-4.25, 2.0, 0);
    house.add(hWin);

    const hDoor = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 2.1, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.75 })
    );
    hDoor.position.set(-4.25, 1.35, 2.1);
    house.add(hDoor);

    const hRoof = new THREE.Mesh(
      new THREE.ConeGeometry(6.8, 2.2, 4),
      new THREE.MeshStandardMaterial({ color: roofHex as number, roughness: 0.55, flatShading: true })
    );
    hRoof.rotation.y = Math.PI / 4;
    hRoof.position.y = 4.4;
    hRoof.castShadow = true;
    house.add(hRoof);

    const palm = createPalmTree(4.4);
    palm.position.set(-5.0, 0, 4.4);
    house.add(palm);

    eastHousesGroup.add(house);
  });

  const eastHouseTree = createLowPolyTree(4.4, 3.8, 0x15803d);
  eastHouseTree.position.set(43.5, 0, -45);
  eastHousesGroup.add(eastHouseTree);

  scene.add(eastHousesGroup);
  tagClickable(eastHousesGroup, 'east_houses', clickableTargets);

  // ---------------------------------------------------------------------------
  // 6. PERIMETER FENCE WALLS (กำแพงรั้วตามแนวถนน) & TREES
  // ---------------------------------------------------------------------------
  const eastFenceGroup = new THREE.Group();
  const frontYellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.75 });
  const frontGreenMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.8 });

  // Yellow & Green Front Fence segments (matching Photo 2, 3, 4!)
  [
    [-42.6, 16.8], // West yard front corner (in front of ศาลพระภูมิ)
    [-24.65, 5.1], // Between West entrance gate & school sign
    [6.05, 37.9], // From school sign Eastward to East entrance road
  ].forEach(([fx, fw]) => {
    const fWall = new THREE.Mesh(new THREE.BoxGeometry(fw, 1.05, 0.35), frontYellowMat);
    fWall.position.set(fx, 0.525, 36.5);
    fWall.castShadow = true;
    eastFenceGroup.add(fWall);

    const fRail = new THREE.Mesh(new THREE.BoxGeometry(fw, 0.18, 0.45), frontGreenMat);
    fRail.position.set(fx, 1.05, 36.5);
    eastFenceGroup.add(fRail);
  });

  // Cyan-White School Fence along West Road (West yard side enclosing ศาลพระภูมิ -> แท้งน้ำ -> ซุ้มพระ -> อนุบาล!)
  const westYardFence = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.3, 48), whiteTrimMat);
  westYardFence.position.set(-34.2, 0.65, 12.5);
  westYardFence.castShadow = true;
  eastFenceGroup.add(westYardFence);
  const westYardCyanCap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 48), cyanPillarMat);
  westYardCyanCap.position.set(-34.2, 1.32, 12.5);
  eastFenceGroup.add(westYardCyanCap);

  // Main Campus West Fence along West Road (with openings for Cross Road z = 0.2..4.8 and Parking Garage z = -67..-61)
  const westMainFenceS = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.25, 31.6), cyanPillarMat);
  westMainFenceS.position.set(-27.2, 0.625, 20.7);
  westMainFenceS.castShadow = true;
  eastFenceGroup.add(westMainFenceS);

  const westMainFenceMid = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.25, 61.1), cyanPillarMat);
  westMainFenceMid.position.set(-27.2, 0.625, -30.45);
  westMainFenceMid.castShadow = true;
  eastFenceGroup.add(westMainFenceMid);

  const westMainFenceN = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.25, 31.5), cyanPillarMat);
  westMainFenceN.position.set(-27.2, 0.625, -82.75);
  westMainFenceN.castShadow = true;
  eastFenceGroup.add(westMainFenceN);

  // East Perimeter Wall (outer side of East Road)
  const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.35, 135), whiteTrimMat);
  eastWall.position.set(30.8, 0.675, -31);
  eastWall.castShadow = true;
  eastFenceGroup.add(eastWall);

  // North Rear Wall
  const northWall = new THREE.Mesh(new THREE.BoxGeometry(58, 1.2, 0.4), whiteTrimMat);
  northWall.position.set(1.8, 0.6, -98.5);
  eastFenceGroup.add(northWall);

  // Instanced Fence Posts along road & perimeter fences
  const postGeo = new THREE.BoxGeometry(0.46, 1.55, 0.46);
  const postMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });
  const postCoords: [number, number][] = [];
  for (let x = -50; x <= -35; x += 4.2) postCoords.push([x, 36.5]);
  for (let x = -11; x <= 24; x += 4.2) postCoords.push([x, 36.5]);
  for (let z = -11; z <= 36; z += 4.6) postCoords.push([-34.2, z]);
  for (let z = -96; z <= 0; z += 4.6) {
    if (z < -67.2 || z > -60.8) postCoords.push([-27.2, z]);
  }
  for (let z = 6; z <= 35; z += 4.6) postCoords.push([-27.2, z]);
  for (let z = -96; z <= 34; z += 4.6) postCoords.push([30.8, z]);

  const postInst = new THREE.InstancedMesh(postGeo, postMat, postCoords.length);
  const dummy = new THREE.Object3D();
  postCoords.forEach(([px, pz], idx) => {
    dummy.position.set(px, 0.775, pz);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    postInst.setMatrixAt(idx, dummy.matrix);
  });
  postInst.instanceMatrix.needsUpdate = true;
  postInst.computeBoundingSphere();
  eastFenceGroup.add(postInst);

  // Hero Tropical Shade Trees (ต้นหูกวาง & ต้นไม้ใหญ่)
  const playShadeTree1 = createLowPolyTree(4.6, 4.3, 0x15803d);
  playShadeTree1.position.set(19.5, 0, -4.5);
  eastFenceGroup.add(playShadeTree1);

  const playShadeTree2 = createLowPolyTree(4.2, 3.6, 0x16a34a);
  playShadeTree2.position.set(23.5, 0, -17.5);
  eastFenceGroup.add(playShadeTree2);

  // Iconic Huge Tree behind School Sign (Photo 2, 3 & 4!)
  const signBigTree = createLowPolyTree(6.8, 5.2, 0x166534);
  signBigTree.position.set(-20.5, 0, 31.2);
  eastFenceGroup.add(signBigTree);

  const eastFieldShadeTree = createLowPolyTree(5.0, 4.2, 0x16a34a);
  eastFieldShadeTree.position.set(22.5, 0, 14.0);
  eastFenceGroup.add(eastFieldShadeTree);

  // Flowering red-orange ornamental shrubs along outside of front fence (Photo 2 & 3!)
  const shrubMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.85, flatShading: true });
  const bloomMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.7, flatShading: true });
  for (let sx = -4; sx <= 22; sx += 4.2) {
    const shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), shrubMat);
    shrub.position.set(sx, 0.65, 38.0);
    shrub.castShadow = true;
    eastFenceGroup.add(shrub);

    if (sx > 4) {
      const bloom = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), bloomMat);
      bloom.position.set(sx + 0.25, 1.15, 38.15);
      eastFenceGroup.add(bloom);
    }
  }

  // Instanced Ashoka Column Trees (ต้นอโศกอินเดีย) along fences
  const ashokaCoords: [number, number][] = [];
  for (let z = -34; z <= 32; z += 5.2) ashokaCoords.push([32.3, z]);
  for (let z = 7; z <= 29; z += 5.2) ashokaCoords.push([-25.6, z]);
  for (let x = -4; x <= 23; x += 4.8) ashokaCoords.push([x, 35.3]);

  const ashokaTrunkGeo = new THREE.CylinderGeometry(0.18, 0.25, 2.2, 6);
  ashokaTrunkGeo.translate(0, 1.1, 0);
  const ashokaTrunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
  const ashokaTrunkInst = new THREE.InstancedMesh(ashokaTrunkGeo, ashokaTrunkMat, ashokaCoords.length);

  const ashokaLeafGeo = new THREE.ConeGeometry(1.15, 6.2, 7);
  ashokaLeafGeo.translate(0, 4.5, 0);
  const ashokaLeafMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.78,
    flatShading: true,
  });
  const ashokaLeafInst = new THREE.InstancedMesh(ashokaLeafGeo, ashokaLeafMat, ashokaCoords.length);

  const cDummy = new THREE.Object3D();
  const paletteGreens = [0x15803d, 0x16a34a, 0x22c55e, 0x166534];
  const tempColor = new THREE.Color();

  ashokaCoords.forEach(([tx, tz], i) => {
    const scaleJitter = 0.85 + ((i * 37) % 30) / 100;
    cDummy.position.set(tx, 0, tz);
    cDummy.rotation.y = (i * 1.1) % (Math.PI * 2);
    cDummy.scale.set(scaleJitter, scaleJitter, scaleJitter);
    cDummy.updateMatrix();
    ashokaTrunkInst.setMatrixAt(i, cDummy.matrix);
    ashokaLeafInst.setMatrixAt(i, cDummy.matrix);

    tempColor.setHex(paletteGreens[i % paletteGreens.length]);
    ashokaLeafInst.setColorAt(i, tempColor);
  });
  ashokaTrunkInst.instanceMatrix.needsUpdate = true;
  ashokaLeafInst.instanceMatrix.needsUpdate = true;
  if (ashokaLeafInst.instanceColor) ashokaLeafInst.instanceColor.needsUpdate = true;
  ashokaTrunkInst.computeBoundingSphere();
  ashokaLeafInst.computeBoundingSphere();
  ashokaLeafInst.castShadow = true;

  eastFenceGroup.add(ashokaTrunkInst);
  eastFenceGroup.add(ashokaLeafInst);

  scene.add(eastFenceGroup);
  tagClickable(eastFenceGroup, 'east_fence', clickableTargets);

  // Distant Farmland Trees (> 35 instances -> InstancedMesh)
  const distantCoords: [number, number][] = [];
  for (let i = 0; i < 44; i++) {
    const angle = (i / 44) * Math.PI * 2;
    const rad = 104 + ((i * 19) % 34);
    const x = Math.cos(angle) * rad;
    const z = Math.sin(angle) * rad - 28;
    if (Math.abs(z - 45) < 11) continue;
    distantCoords.push([x, z]);
  }
  const distTrunkGeo = new THREE.CylinderGeometry(0.25, 0.35, 2.6, 5);
  distTrunkGeo.translate(0, 1.3, 0);
  const distCrownGeo = new THREE.IcosahedronGeometry(2.3, 1);
  distCrownGeo.translate(0, 4.2, 0);

  const distTrunkInst = new THREE.InstancedMesh(distTrunkGeo, ashokaTrunkMat, distantCoords.length);
  const distCrownInst = new THREE.InstancedMesh(distCrownGeo, ashokaLeafMat, distantCoords.length);

  distantCoords.forEach(([dx, dz], idx) => {
    const sc = 0.85 + ((idx * 23) % 35) / 100;
    cDummy.position.set(dx, 0, dz);
    cDummy.rotation.y = idx * 0.8;
    cDummy.scale.set(sc, sc, sc);
    cDummy.updateMatrix();
    distTrunkInst.setMatrixAt(idx, cDummy.matrix);
    distCrownInst.setMatrixAt(idx, cDummy.matrix);
    tempColor.setHex(paletteGreens[(idx + 1) % paletteGreens.length]);
    distCrownInst.setColorAt(idx, tempColor);
  });
  distTrunkInst.instanceMatrix.needsUpdate = true;
  distCrownInst.instanceMatrix.needsUpdate = true;
  if (distCrownInst.instanceColor) distCrownInst.instanceColor.needsUpdate = true;
  distTrunkInst.computeBoundingSphere();
  distCrownInst.computeBoundingSphere();
  scene.add(distTrunkInst);
  scene.add(distCrownInst);

  // ---------------------------------------------------------------------------
  // 7. ANIMATED VEHICLES ON HIGHWAY & SCHOOL ROAD (มีรถวิ่งบนถนนไปมา)
  // ---------------------------------------------------------------------------
  const vehicleSpecs: {
    kind: 'sedan' | 'pickup' | 'van' | 'motorbike';
    color: number;
    x: number;
    z: number;
    rotY: number;
    axis: 'x' | 'z';
    speed: number;
    minCoord: number;
    maxCoord: number;
  }[] = [
    // Main Highway Eastbound (+X)
    { kind: 'pickup', color: 0x0284c7, x: -65, z: 47.2, rotY: 0, axis: 'x', speed: 13.5, minCoord: -115, maxCoord: 115 },
    { kind: 'sedan', color: 0xf8fafc, x: 10, z: 47.2, rotY: 0, axis: 'x', speed: 16.0, minCoord: -115, maxCoord: 115 },
    { kind: 'van', color: 0xfacc15, x: 82, z: 47.2, rotY: 0, axis: 'x', speed: 11.5, minCoord: -115, maxCoord: 115 },
    // Main Highway Westbound (-X)
    { kind: 'sedan', color: 0x334155, x: 55, z: 42.8, rotY: Math.PI, axis: 'x', speed: -15.0, minCoord: -115, maxCoord: 115 },
    { kind: 'sedan', color: 0xef4444, x: -25, z: 42.8, rotY: Math.PI, axis: 'x', speed: -13.0, minCoord: -115, maxCoord: 115 },
    { kind: 'pickup', color: 0xf97316, x: -95, z: 42.8, rotY: Math.PI, axis: 'x', speed: -12.0, minCoord: -115, maxCoord: 115 },
    // School West Entrance Road (Northbound & Southbound)
    { kind: 'motorbike', color: 0xec4899, x: -29.2, z: 22, rotY: Math.PI / 2, axis: 'z', speed: -6.2, minCoord: -46, maxCoord: 39 },
    { kind: 'sedan', color: 0x94a3b8, x: -31.8, z: -18, rotY: -Math.PI / 2, axis: 'z', speed: 7.0, minCoord: -46, maxCoord: 39 },
  ];

  vehicleSpecs.forEach((spec) => {
    const vMesh = createLowPolyVehicle(spec.kind, spec.color, sharedHeadlightMat, sharedTaillightMat);
    vMesh.position.set(spec.x, 0.04, spec.z);
    vMesh.rotation.y = spec.rotY;
    scene.add(vMesh);
    vehicles.push({
      mesh: vMesh,
      axis: spec.axis,
      speed: spec.speed,
      minCoord: spec.minCoord,
      maxCoord: spec.maxCoord,
    });
  });

  // ---------------------------------------------------------------------------
  // 8. STREETLAMPS & NIGHT LIGHTS
  // ---------------------------------------------------------------------------
  const lampPositions: [number, number, number][] = [
    [-25, 39.2, 0],
    [-12, 39.2, 0],
    [4, 39.2, 0],
    [20, 39.2, 0],
    [-33.6, 20, Math.PI / 2],
    [-33.6, -2, Math.PI / 2],
    [-15, 0.2, 0],
    [15, 0.2, 0],
    [-12, -21, 0],
    [8, -21, 0],
    [26.5, -10, -Math.PI / 2],
    [26.5, -30, -Math.PI / 2],
  ];

  const lampPostMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 });
  lampPositions.forEach(([lx, lz, rotY], idx) => {
    const lamp = new THREE.Group();
    lamp.position.set(lx, 0, lz);
    lamp.rotation.y = rotY;

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 4.4, 6), lampPostMat);
    pole.position.y = 2.2;
    pole.castShadow = true;
    lamp.add(pole);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.9), lampPostMat);
    arm.position.set(0, 4.35, 0.35);
    lamp.add(arm);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      roughness: 0.25,
      emissive: new THREE.Color(0xffbe0b),
      emissiveIntensity: 0,
    });
    lampBulbMaterials.push(bulbMat);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), bulbMat);
    bulb.position.set(0, 4.2, 0.75);
    lamp.add(bulb);

    const poolMat = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    lampPools.push(poolMat);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(3.4, 16), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.06, 0.75);
    lamp.add(pool);

    scene.add(lamp);

    if (idx === 1 || idx === 3 || idx === 4 || idx === 6 || idx === 8 || idx === 10) {
      const pLight = new THREE.PointLight(0xffb703, 0, 28, 1.55);
      pLight.position.set(lx, 4.4, lz);
      scene.add(pLight);
      nightLights.push(pLight);
    }
  });

  const shrineLight = new THREE.PointLight(0xffaa00, 0, 14, 1.6);
  shrineLight.position.set(-38.5, 2.8, 12.5);
  scene.add(shrineLight);
  nightLights.push(shrineLight);

  const spiritLight = new THREE.PointLight(0xffbe0b, 0, 12, 1.6);
  spiritLight.position.set(-40.5, 2.6, 31);
  scene.add(spiritLight);
  nightLights.push(spiritLight);

  const mainBldgLight = new THREE.PointLight(0xffe082, 0, 26, 1.5);
  mainBldgLight.position.set(-2, 4.5, -28.5);
  scene.add(mainBldgLight);
  nightLights.push(mainBldgLight);

  // ---------------------------------------------------------------------------
  // 9. SKY CELESTIAL OBJECTS
  // ---------------------------------------------------------------------------
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.9,
    flatShading: true,
    transparent: true,
    opacity: 0.92,
  });
  [
    [-38, 38, -50, 1.2],
    [15, 44, -68, 1.4],
    [52, 36, -15, 1.0],
    [-48, 40, 18, 1.1],
    [8, 42, 38, 0.95],
  ].forEach(([cx, cy, cz, sc]) => {
    const cg = new THREE.Group();
    cg.position.set(cx, cy, cz);
    cg.scale.setScalar(sc);
    [
      [0, 0, 0, 2.6],
      [-2.2, -0.3, 0.4, 1.9],
      [2.3, -0.2, -0.3, 2.0],
      [0.6, 0.8, 0.2, 1.8],
    ].forEach(([x, y, z, r]) => {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), cloudMat);
      puff.position.set(x, y, z);
      cg.add(puff);
    });
    scene.add(cg);
    clouds.push(cg);
  });

  const sunMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(4.2, 1),
    new THREE.MeshBasicMaterial({ color: 0xfde047 })
  );
  scene.add(sunMesh);

  const moonMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(3.2, 1),
    new THREE.MeshBasicMaterial({ color: 0xe2e8f0 })
  );
  scene.add(moonMesh);

  const starCount = 320;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.42;
    const r = 175;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi) + 10;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 1.4,
    transparent: true,
    opacity: 0,
    fog: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  return {
    clickableTargets,
    windowMaterials,
    lampBulbMaterials,
    lampPools,
    nightLights,
    headlightMaterials,
    taillightMaterials,
    wavingFlags,
    windmillBlades,
    vehicles,
    soccerPlayers,
    soccerBall,
    clouds,
    stars,
    sunMesh,
    moonMesh,
  };
}
