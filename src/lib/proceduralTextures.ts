import * as THREE from 'three';

let cachedCarbonTextures: {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} | null = null;

/**
 * Generates a realistic 3K twill carbon fiber weave diffuse + bump texture
 * procedurally using an offscreen HTML5 Canvas (zero external asset URLs).
 */
export function getCarbonFiberTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  if (cachedCarbonTextures) return cachedCarbonTextures;

  const size = 256;
  const diffuseCanvas = document.createElement('canvas');
  diffuseCanvas.width = size;
  diffuseCanvas.height = size;
  const dCtx = diffuseCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Base dark graphite
  dCtx.fillStyle = '#111419';
  dCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#555555';
  bCtx.fillRect(0, 0, size, size);

  const cell = 16;
  const cols = size / cell;
  const rows = size / cell;

  // 2x2 twill weave pattern
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const phase = (x + y) % 4;
      const isWarp = phase < 2;

      const px = x * cell;
      const py = y * cell;

      if (isWarp) {
        const grad = dCtx.createLinearGradient(px, py, px + cell, py);
        grad.addColorStop(0, '#12161c');
        grad.addColorStop(0.5, '#2b323d');
        grad.addColorStop(1, '#12161c');
        dCtx.fillStyle = grad;
        dCtx.fillRect(px + 1, py + 1, cell - 2, cell - 2);

        const bGrad = bCtx.createLinearGradient(px, py, px + cell, py);
        bGrad.addColorStop(0, '#404040');
        bGrad.addColorStop(0.5, '#d8d8d8');
        bGrad.addColorStop(1, '#404040');
        bCtx.fillStyle = bGrad;
        bCtx.fillRect(px + 1, py + 1, cell - 2, cell - 2);
      } else {
        const grad = dCtx.createLinearGradient(px, py, px, py + cell);
        grad.addColorStop(0, '#0e1116');
        grad.addColorStop(0.5, '#212730');
        grad.addColorStop(1, '#0e1116');
        dCtx.fillStyle = grad;
        dCtx.fillRect(px + 1, py + 1, cell - 2, cell - 2);

        const bGrad = bCtx.createLinearGradient(px, py, px, py + cell);
        bGrad.addColorStop(0, '#303030');
        bGrad.addColorStop(0.5, '#b0b0b0');
        bGrad.addColorStop(1, '#303030');
        bCtx.fillStyle = bGrad;
        bCtx.fillRect(px + 1, py + 1, cell - 2, cell - 2);
      }
    }
  }

  const map = new THREE.CanvasTexture(diffuseCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(6, 6);
  map.anisotropy = 8;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(6, 6);
  bumpMap.anisotropy = 8;

  cachedCarbonTextures = { map, bumpMap };
  return cachedCarbonTextures;
}

let cachedPcbTexture: THREE.CanvasTexture | null = null;

/**
 * Generates a matte PCB trace texture with fine copper routing lines and vias.
 */
export function getPcbTraceTexture(baseColor = '#0c2320', traceColor = '#16413b'): THREE.CanvasTexture {
  if (cachedPcbTexture && baseColor === '#0c2320') return cachedPcbTexture;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = traceColor;
  ctx.lineWidth = 2;

  for (let i = 16; i < size; i += 20) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(i * 0.6, i);
    ctx.lineTo(i * 0.6 + 24, i + 24);
    ctx.lineTo(size, i + 24);
    ctx.stroke();
  }

  // Tiny gold vias
  ctx.fillStyle = '#c89d3c';
  for (let y = 24; y < size; y += 48) {
    for (let x = 24; x < size; x += 48) {
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  if (baseColor === '#0c2320') cachedPcbTexture = tex;
  return tex;
}
