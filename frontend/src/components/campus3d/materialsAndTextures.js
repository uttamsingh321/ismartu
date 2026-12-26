import * as THREE from 'three';

export function createAsphaltTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1f2229';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle asphalt aggregate grain
  for (let i = 0; i < 6500; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 26 + Math.floor(Math.random() * 22);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Center dashed road markings
  ctx.fillStyle = '#d4d4d8';
  for (let x = 16; x < 512; x += 64) {
    ctx.fillRect(x, 252, 34, 6);
  }

  // Edge lines
  ctx.fillStyle = 'rgba(245, 196, 81, 0.55)';
  ctx.fillRect(0, 14, 512, 4);
  ctx.fillRect(0, 494, 512, 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createConcreteTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#2b2d35';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 2000; i += 1) {
    const v = 38 + Math.floor(Math.random() * 18);
    ctx.fillStyle = `rgb(${v},${v + 1},${v + 5})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }

  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 2;
  for (let i = 64; i < 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGrassTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#18281e';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 4500; i += 1) {
    const g = 34 + Math.floor(Math.random() * 26);
    ctx.fillStyle = `rgb(${Math.floor(g * 0.55)}, ${g + 12}, ${Math.floor(g * 0.65)})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCurtainWallTextures(stories) {
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = 512;
  colorCanvas.height = 512;
  const cCtx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rCtx = roughCanvas.getContext('2d');

  // Aluminum spandrel base
  cCtx.fillStyle = '#242730';
  cCtx.fillRect(0, 0, 512, 512);
  rCtx.fillStyle = '#999999'; // medium roughness for aluminum
  rCtx.fillRect(0, 0, 512, 512);

  const floorH = 512 / stories;
  for (let f = 0; f < stories; f += 1) {
    const y = f * floorH + floorH * 0.22;
    const h = floorH * 0.58;

    for (let x = 16; x < 496; x += 48) {
      const isLit = (f * 3 + x) % 5 !== 0;
      const grad = cCtx.createLinearGradient(x, y, x, y + h);
      if (isLit) {
        grad.addColorStop(0, '#334155');
        grad.addColorStop(0.55, '#475569');
        grad.addColorStop(1, '#f5c451');
      } else {
        grad.addColorStop(0, '#0f172a');
        grad.addColorStop(1, '#1e293b');
      }
      cCtx.fillStyle = grad;
      cCtx.fillRect(x, y, 36, h);

      // Glossy glass in roughness map (dark = smooth/reflective)
      rCtx.fillStyle = '#181818';
      rCtx.fillRect(x, y, 36, h);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  return { map, roughnessMap };
}

export function createSignageTexture(code, subtitle) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#E30613';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 504, 120);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(`ISMARTU  ${code}`, 28, 66);

  ctx.fillStyle = '#F5C451';
  ctx.font = '600 22px monospace';
  ctx.fillText(subtitle, 30, 102);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
