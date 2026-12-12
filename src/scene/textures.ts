import * as THREE from 'three';

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createSchoolSignTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(22, 22, canvas.width - 44, canvas.height - 44);

  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(225, 36, 4, canvas.height - 72);

  ctx.beginPath();
  ctx.arc(125, 130, 56, 0, Math.PI * 2);
  ctx.fillStyle = '#fef3c7';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#f59e0b';
  ctx.stroke();

  ctx.fillStyle = '#1e3a8a';
  ctx.font = '700 24px Prompt, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('คำขวัญ', 125, 224);
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 22px Sarabun, sans-serif';
  ctx.fillText('ศึกษาดี มีวินัย', 125, 260);
  ctx.fillText('ใฝ่คุณธรรม นำชาติเจริญ', 125, 292);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 66px Prompt, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('โรงเรียนบ้านหนองกรด', 625, 165);

  ctx.fillStyle = '#fde68a';
  ctx.font = '600 32px Sarabun, sans-serif';
  ctx.fillText('สำนักงานเขตพื้นที่การศึกษาประถมศึกษา', 625, 232);
  ctx.fillText('กำแพงเพชร เขต ๑', 625, 278);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createWallSignTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(92, 114, 34, Math.PI, 0, false);
  ctx.lineTo(92, 182);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(92, 114, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();

  ctx.fillStyle = '#334155';
  ctx.font = '700 54px Prompt, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('โรงเรียนบ้านหนองกรด', 148, 136);

  ctx.fillStyle = '#64748b';
  ctx.font = '600 24px Sarabun, sans-serif';
  ctx.fillText('Bannongkrot School', 152, 176);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createMilestoneTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 320);

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 28, 160, 100);
  ctx.fillStyle = '#1e293b';
  ctx.font = '700 22px Prompt, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('สพฐ.', 128, 86);

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 26px Sarabun, sans-serif';
  ctx.fillText('โรงเรียน', 128, 174);
  ctx.fillText('บ้านหนองกรด', 128, 210);
  ctx.font = '700 44px Prompt, sans-serif';
  ctx.fillText('กม. 4', 128, 272);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createHighwaySignTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, 484, 228);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 42px Prompt, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('กำแพงเพชร  ◀  ▶  พิจิตร', 256, 118);

  ctx.fillStyle = '#fde047';
  ctx.font = '600 28px Sarabun, sans-serif';
  ctx.fillText('ทางหลวงสายหลักหน้าโรงเรียน', 256, 182);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createKhokNongNaSignTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#9a3412';
  ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = '#fdba74';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 172);

  ctx.fillStyle = '#fef3c7';
  ctx.font = '700 24px Sarabun, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ศูนย์การเรียนรู้ศาสตร์พระราชา', 256, 56);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 38px Prompt, sans-serif';
  ctx.fillText('โคก หนอง นา แห่งความหวัง', 256, 114);

  ctx.fillStyle = '#fde047';
  ctx.font = '600 22px Sarabun, sans-serif';
  ctx.fillText('โรงเรียนบ้านหนองกรด', 256, 154);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createSimpleBannerTexture(
  title: string,
  bgColor: string,
  textColor: string,
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = textColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 140);

  ctx.fillStyle = textColor;
  ctx.font = '700 44px Prompt, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 256, 82);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createThaiFlagTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 168;
  const ctx = canvas.getContext('2d')!;

  const h = canvas.height / 6;
  ctx.fillStyle = '#A51931';
  ctx.fillRect(0, 0, canvas.width, h);
  ctx.fillStyle = '#F4F5F8';
  ctx.fillRect(0, h, canvas.width, h);
  ctx.fillStyle = '#2D2A4A';
  ctx.fillRect(0, h * 2, canvas.width, h * 2);
  ctx.fillStyle = '#F4F5F8';
  ctx.fillRect(0, h * 4, canvas.width, h);
  ctx.fillStyle = '#A51931';
  ctx.fillRect(0, h * 5, canvas.width, h);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createBasketballCourtTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d')!;

  // Concrete apron border matching aerial photo
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, 1024, 576);

  // Yellow painted basketball court matching DJI_0546_0
  ctx.fillStyle = '#eab308';
  ctx.fillRect(58, 48, 908, 480);

  // Subtle key & center circle accents
  ctx.fillStyle = '#ca8a04';
  ctx.fillRect(58, 192, 170, 192);
  ctx.fillRect(796, 192, 170, 192);

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(512, 288, 66, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 7;
  ctx.strokeRect(58, 48, 908, 480);

  ctx.beginPath();
  ctx.moveTo(512, 48);
  ctx.lineTo(512, 528);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(512, 288, 66, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeRect(58, 192, 170, 192);
  ctx.beginPath();
  ctx.arc(228, 288, 60, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(104, 288, 190, -Math.PI * 0.42, Math.PI * 0.42);
  ctx.stroke();

  ctx.strokeRect(796, 192, 170, 192);
  ctx.beginPath();
  ctx.arc(796, 288, 60, Math.PI / 2, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(920, 288, 190, Math.PI * 0.58, Math.PI * 1.42);
  ctx.stroke();

  return finalizeColorTexture(canvas, anisotropy);
}

export function createVolleyballCourtTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#d6c7b2';
  ctx.fillRect(0, 0, 1024, 576);

  ctx.fillStyle = '#2b938c';
  ctx.fillRect(72, 58, 880, 460);

  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 8;
  ctx.strokeRect(72, 58, 880, 460);

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(512, 58);
  ctx.lineTo(512, 518);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(352, 58);
  ctx.lineTo(352, 518);
  ctx.moveTo(672, 58);
  ctx.lineTo(672, 518);
  ctx.stroke();

  return finalizeColorTexture(canvas, anisotropy);
}

export function createSoccerFieldTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  const stripes = 12;
  const stripeH = canvas.height / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#4ade80' : '#22c55e';
    ctx.fillRect(0, i * stripeH, canvas.width, stripeH);
  }

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.lineWidth = 8;
  ctx.strokeRect(48, 48, 928, 928);

  ctx.beginPath();
  ctx.moveTo(48, 512);
  ctx.lineTo(976, 512);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(512, 512, 110, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(512, 512, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.strokeRect(272, 48, 480, 150);
  ctx.strokeRect(372, 48, 280, 62);

  ctx.strokeRect(272, 826, 480, 150);
  ctx.strokeRect(372, 914, 280, 62);

  return finalizeColorTexture(canvas, anisotropy);
}

export function createRoadTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 400; i++) {
    ctx.fillRect(Math.random() * 512, Math.random() * 256, 3, 3);
  }

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 14, 512, 8);
  ctx.fillRect(0, 234, 512, 8);

  ctx.fillStyle = '#fbbf24';
  for (let x = 16; x < 512; x += 96) {
    ctx.fillRect(x, 123, 52, 10);
  }

  return finalizeColorTexture(canvas, anisotropy, 12, 1);
}

export function createZebraCrosswalkTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ef4444';
  ctx.fillRect(0, 0, 256, 42);
  ctx.fillRect(0, 214, 256, 42);

  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 42, 256, 172);
  ctx.fillStyle = '#f8fafc';
  for (let x = 12; x < 248; x += 42) {
    ctx.fillRect(x, 48, 22, 160);
  }

  return finalizeColorTexture(canvas, anisotropy);
}
