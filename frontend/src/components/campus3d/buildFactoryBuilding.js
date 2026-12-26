import * as THREE from 'three';
import {
  createCurtainWallTextures,
  createSignageTexture,
} from './materialsAndTextures';

export function buildFactoryBuilding(b, parentGroup, disposables) {
  const [bw, bh, bd] = b.size;
  const bGroup = new THREE.Group();
  bGroup.position.set(b.pos[0], 0, b.pos[2]);
  parentGroup.add(bGroup);

  // 1. Concrete Foundation Plinth & Entrance Steps
  const plinthGeo = new THREE.BoxGeometry(bw + 0.55, 0.18, bd + 0.55);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: '#32343d',
    roughness: 0.85,
    metalness: 0.08,
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.y = 0.09;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  bGroup.add(plinth);
  disposables.push(plinthGeo, plinthMat);

  // 2. Main Multi-Story Architectural Shell with PBR Curtain-Wall Glass
  const { map, roughnessMap } = createCurtainWallTextures(b.stories);
  disposables.push(map, roughnessMap);

  const wallMat = new THREE.MeshStandardMaterial({
    map,
    roughnessMap,
    roughness: 0.85,
    metalness: 0.55,
    envMapIntensity: 1.4,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: '#22242c',
    roughness: 0.72,
    metalness: 0.25,
  });

  const bodyGeo = new THREE.BoxGeometry(bw, bh, bd);
  const body = new THREE.Mesh(bodyGeo, [wallMat, wallMat, roofMat, roofMat, wallMat, wallMat]);
  body.position.y = 0.18 + bh / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  body.userData = { buildingId: b.id };
  bGroup.add(body);
  disposables.push(bodyGeo, wallMat, roofMat);

  // 3. Structural Exterior Aluminum Columns (Facade Depth)
  const colGeo = new THREE.BoxGeometry(0.11, bh + 0.04, 0.11);
  const colMat = new THREE.MeshStandardMaterial({
    color: '#3f424e',
    roughness: 0.4,
    metalness: 0.75,
  });
  const colOffsets = [
    [-bw / 2, -bd / 2],
    [bw / 2, -bd / 2],
    [-bw / 2, bd / 2],
    [bw / 2, bd / 2],
    [0, -bd / 2],
    [0, bd / 2],
  ];
  colOffsets.forEach(([cx, cz]) => {
    const col = new THREE.Mesh(colGeo, colMat);
    col.position.set(cx, 0.18 + bh / 2, cz);
    col.castShadow = true;
    bGroup.add(col);
  });
  disposables.push(colGeo, colMat);

  // 4. Glass Canopy Entrance & Signage Fascia
  const canopyGeo = new THREE.BoxGeometry(bw * 0.46, 0.06, 0.45);
  const canopyMat = new THREE.MeshStandardMaterial({
    color: '#93c5fd',
    roughness: 0.1,
    metalness: 0.8,
    transparent: true,
    opacity: 0.72,
  });
  const canopy = new THREE.Mesh(canopyGeo, canopyMat);
  canopy.position.set(0, 0.62, bd / 2 + 0.22);
  canopy.castShadow = true;
  bGroup.add(canopy);
  disposables.push(canopyGeo, canopyMat);

  const signTex = createSignageTexture(b.code, `${b.year} CAMPUS`);
  const signGeo = new THREE.BoxGeometry(bw * 0.56, 0.26, 0.06);
  const signMat = new THREE.MeshStandardMaterial({
    map: signTex,
    roughness: 0.3,
    metalness: 0.4,
  });
  const sign = new THREE.Mesh(signGeo, signMat);
  sign.position.set(0, 0.18 + bh - 0.24, bd / 2 + 0.04);
  bGroup.add(sign);
  disposables.push(signTex, signGeo, signMat);

  // 5. Loading Docks on Side Facade (Roll-up Doors)
  const dockGeo = new THREE.BoxGeometry(0.06, 0.42, 0.36);
  const dockMat = new THREE.MeshStandardMaterial({ color: '#52525b', metalness: 0.6, roughness: 0.5 });
  [-bd * 0.22, bd * 0.22].forEach((dz) => {
    const dock = new THREE.Mesh(dockGeo, dockMat);
    dock.position.set(bw / 2 + 0.02, 0.39, dz);
    bGroup.add(dock);
  });
  disposables.push(dockGeo, dockMat);

  // 6. Detailed Rooftop: Parapet, Cleanroom HVAC Chillers, Pipes & Solar Arrays
  const parapetMat = new THREE.MeshStandardMaterial({ color: '#2e313b', roughness: 0.6, metalness: 0.4 });
  const pH = 0.14;
  const pTopY = 0.18 + bh + pH / 2;
  const pLong = new THREE.BoxGeometry(bw + 0.08, pH, 0.08);
  const pShort = new THREE.BoxGeometry(0.08, pH, bd + 0.08);

  [
    [0, pTopY, bd / 2, pLong],
    [0, pTopY, -bd / 2, pLong],
    [bw / 2, pTopY, 0, pShort],
    [-bw / 2, pTopY, 0, pShort],
  ].forEach(([px, py, pz, g]) => {
    const m = new THREE.Mesh(g, parapetMat);
    m.position.set(px, py, pz);
    m.castShadow = true;
    bGroup.add(m);
  });
  disposables.push(parapetMat, pLong, pShort);

  // HVAC Chiller Units + Ducts
  const hvacGeo = new THREE.BoxGeometry(bw * 0.34, 0.26, bd * 0.28);
  const hvacMat = new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.45, metalness: 0.65 });
  const hvac = new THREE.Mesh(hvacGeo, hvacMat);
  hvac.position.set(-bw * 0.2, 0.18 + bh + 0.13, -bd * 0.15);
  hvac.castShadow = true;
  bGroup.add(hvac);

  const pipeGeo = new THREE.CylinderGeometry(0.05, 0.05, bw * 0.32, 10);
  const pipe = new THREE.Mesh(pipeGeo, hvacMat);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.set(bw * 0.05, 0.18 + bh + 0.1, -bd * 0.15);
  pipe.castShadow = true;
  bGroup.add(pipe);
  disposables.push(hvacGeo, hvacMat, pipeGeo);

  // Tilted Solar Panel Array
  const solarGeo = new THREE.BoxGeometry(bw * 0.36, 0.03, bd * 0.26);
  const solarMat = new THREE.MeshStandardMaterial({
    color: '#0f294a',
    roughness: 0.15,
    metalness: 0.85,
  });
  const solar = new THREE.Mesh(solarGeo, solarMat);
  solar.position.set(bw * 0.2, 0.18 + bh + 0.12, bd * 0.18);
  solar.rotation.x = 0.26;
  solar.castShadow = true;
  bGroup.add(solar);
  disposables.push(solarGeo, solarMat);

  // 7. Premium Highlight Accent Ring (activated on selection/hover)
  const accentGeo = new THREE.BoxGeometry(bw + 0.12, 0.06, bd + 0.12);
  const accentMat = new THREE.MeshStandardMaterial({
    color: '#3f3f46',
    emissive: '#000000',
    emissiveIntensity: 0,
    roughness: 0.25,
    metalness: 0.6,
  });
  const accentStrip = new THREE.Mesh(accentGeo, accentMat);
  accentStrip.position.y = 0.18 + bh + 0.02;
  bGroup.add(accentStrip);
  disposables.push(accentGeo, accentMat);

  return { body, bGroup, accentMat };
}
