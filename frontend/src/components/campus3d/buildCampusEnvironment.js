import * as THREE from 'three';
import {
  createAsphaltTexture,
  createConcreteTexture,
  createGrassTexture,
} from './materialsAndTextures';

export function buildCampusEnvironment(scene, disposables) {
  const envGroup = new THREE.Group();
  scene.add(envGroup);

  const grassTex = createGrassTexture();
  const asphaltTex = createAsphaltTexture();
  const concreteTex = createConcreteTexture();
  disposables.push(grassTex, asphaltTex, concreteTex);

  // 1. Large-Scale Campus Ground & Lawn
  const lawnGeo = new THREE.BoxGeometry(32, 0.3, 22);
  const lawnMat = new THREE.MeshStandardMaterial({
    map: grassTex,
    roughness: 0.92,
    metalness: 0.02,
  });
  const lawn = new THREE.Mesh(lawnGeo, lawnMat);
  lawn.position.y = -0.15;
  lawn.receiveShadow = true;
  envGroup.add(lawn);
  disposables.push(lawnGeo, lawnMat);

  // 2. Central Industrial Concrete Pad
  const padGeo = new THREE.BoxGeometry(24, 0.04, 15.5);
  const padMat = new THREE.MeshStandardMaterial({
    map: concreteTex,
    roughness: 0.85,
    metalness: 0.05,
  });
  const pad = new THREE.Mesh(padGeo, padMat);
  pad.position.y = 0.02;
  pad.receiveShadow = true;
  envGroup.add(pad);
  disposables.push(padGeo, padMat);

  // 3. Asphalt Spine Boulevard & Cross Roads
  const roadMat = new THREE.MeshStandardMaterial({
    map: asphaltTex,
    roughness: 0.72,
    metalness: 0.08,
  });
  disposables.push(roadMat);

  const mainRoadGeo = new THREE.PlaneGeometry(28, 1.9);
  const mainRoad = new THREE.Mesh(mainRoadGeo, roadMat);
  mainRoad.rotation.x = -Math.PI / 2;
  mainRoad.position.set(0, 0.048, 0.2);
  mainRoad.receiveShadow = true;
  envGroup.add(mainRoad);
  disposables.push(mainRoadGeo);

  const crossRoadGeo = new THREE.PlaneGeometry(1.7, 17);
  const crossRoad = new THREE.Mesh(crossRoadGeo, roadMat);
  crossRoad.rotation.x = -Math.PI / 2;
  crossRoad.position.set(-0.2, 0.047, 0.2);
  crossRoad.receiveShadow = true;
  envGroup.add(crossRoad);
  disposables.push(crossRoadGeo);

  // 4. Instanced Parking Lot Vehicles
  const carBodyGeo = new THREE.BoxGeometry(0.56, 0.22, 0.3);
  const carMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.6 });
  const carPositions = [
    [-9.8, 0.16, 2.2],
    [-9.0, 0.16, 2.2],
    [-8.2, 0.16, 2.2],
    [-7.4, 0.16, 2.2],
    [8.2, 0.16, -2.1],
    [9.0, 0.16, -2.1],
    [9.8, 0.16, -2.1],
  ];
  const carInstanced = new THREE.InstancedMesh(carBodyGeo, carMat, carPositions.length);
  carInstanced.castShadow = true;
  carInstanced.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const carColors = [
    new THREE.Color('#cbd5e1'),
    new THREE.Color('#334155'),
    new THREE.Color('#94a3b8'),
    new THREE.Color('#e2e8f0'),
  ];
  carPositions.forEach((p, idx) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.rotation.y = Math.PI / 2;
    dummy.updateMatrix();
    carInstanced.setMatrixAt(idx, dummy.matrix);
    carInstanced.setColorAt(idx, carColors[idx % carColors.length]);
  });
  envGroup.add(carInstanced);
  disposables.push(carBodyGeo, carMat);

  // 5. Instanced Campus Trees (Trunks + Foliage)
  const treeCoords = [
    [-13.2, -8.2], [-10.5, -8.2], [-7.5, -8.2], [-4.5, -8.2], [4.5, -8.2], [7.8, -8.2], [11.5, -8.2],
    [-13.2, 8.2], [-10.2, 8.2], [-6.8, 8.2], [4.8, 8.2], [8.5, 8.2], [12.4, 8.2],
    [-13.5, -3.5], [-13.5, 3.8], [13.5, -3.8], [13.5, 4.2],
  ];
  const trunkGeo = new THREE.CylinderGeometry(0.07, 0.1, 0.55, 8);
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.9 });
  const canopyGeo = new THREE.DodecahedronGeometry(0.42, 1);
  const canopyMat = new THREE.MeshStandardMaterial({ color: '#24472c', roughness: 0.85 });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCoords.length);
  trunks.castShadow = true;
  canopies.castShadow = true;
  canopies.receiveShadow = true;

  treeCoords.forEach(([x, z], i) => {
    dummy.position.set(x, 0.28, z);
    dummy.rotation.set(0, i * 0.7, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, 0.72, z);
    const s = 0.85 + (i % 3) * 0.15;
    dummy.scale.set(s, s * 1.1, s);
    dummy.updateMatrix();
    canopies.setMatrixAt(i, dummy.matrix);
  });
  envGroup.add(trunks, canopies);
  disposables.push(trunkGeo, trunkMat, canopyGeo, canopyMat);

  // 6. Instanced Streetlights along Main Boulevard
  const poleCoords = [-10, -6, -2.5, 2.5, 6, 10];
  const poleGeo = new THREE.CylinderGeometry(0.03, 0.04, 1.15, 6);
  const poleMat = new THREE.MeshStandardMaterial({ color: '#52525b', metalness: 0.7, roughness: 0.35 });
  const lampGeo = new THREE.BoxGeometry(0.18, 0.05, 0.1);
  const lampMat = new THREE.MeshStandardMaterial({
    color: '#FFE599',
    emissive: '#F5C451',
    emissiveIntensity: 1.6,
  });

  const poles = new THREE.InstancedMesh(poleGeo, poleMat, poleCoords.length * 2);
  const lamps = new THREE.InstancedMesh(lampGeo, lampMat, poleCoords.length * 2);
  poles.castShadow = true;

  let idx = 0;
  poleCoords.forEach((x) => {
    [-0.95, 1.35].forEach((z) => {
      dummy.position.set(x, 0.6, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      poles.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(x, 1.18, z + (z < 0 ? 0.06 : -0.06));
      dummy.updateMatrix();
      lamps.setMatrixAt(idx, dummy.matrix);
      idx += 1;
    });
  });
  envGroup.add(poles, lamps);
  disposables.push(poleGeo, poleMat, lampGeo, lampMat);

  // 7. Perimeter Security Fencing Posts
  const fenceMat = new THREE.MeshStandardMaterial({ color: '#3f3f46', metalness: 0.6, roughness: 0.4 });
  const railGeoH = new THREE.BoxGeometry(28.4, 0.04, 0.04);
  const railGeoV = new THREE.BoxGeometry(0.04, 0.04, 19.4);
  [
    [0, 0.38, -9.7, railGeoH],
    [0, 0.38, 9.7, railGeoH],
    [-14.2, 0.38, 0, railGeoV],
    [14.2, 0.38, 0, railGeoV],
  ].forEach(([x, y, z, g]) => {
    const rail = new THREE.Mesh(g, fenceMat);
    rail.position.set(x, y, z);
    envGroup.add(rail);
  });
  disposables.push(fenceMat, railGeoH, railGeoV);

  return envGroup;
}
