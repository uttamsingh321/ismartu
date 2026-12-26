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
  const lawnGeo = new THREE.BoxGeometry(36, 0.3, 26);
  const lawnMat = new THREE.MeshStandardMaterial({
    map: grassTex,
    roughness: 0.9,
    metalness: 0.02,
  });
  const lawn = new THREE.Mesh(lawnGeo, lawnMat);
  lawn.position.y = -0.15;
  lawn.receiveShadow = true;
  envGroup.add(lawn);
  disposables.push(lawnGeo, lawnMat);

  // 2. Central Industrial Concrete Pad & Sidewalks
  const padGeo = new THREE.BoxGeometry(25, 0.05, 16.5);
  const padMat = new THREE.MeshStandardMaterial({
    map: concreteTex,
    roughness: 0.82,
    metalness: 0.05,
  });
  const pad = new THREE.Mesh(padGeo, padMat);
  pad.position.y = 0.025;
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

  const mainRoadGeo = new THREE.PlaneGeometry(30, 2.0);
  const mainRoad = new THREE.Mesh(mainRoadGeo, roadMat);
  mainRoad.rotation.x = -Math.PI / 2;
  mainRoad.position.set(0, 0.055, 0.2);
  mainRoad.receiveShadow = true;
  envGroup.add(mainRoad);
  disposables.push(mainRoadGeo);

  const crossRoadGeo = new THREE.PlaneGeometry(1.8, 18);
  const crossRoad = new THREE.Mesh(crossRoadGeo, roadMat);
  crossRoad.rotation.x = -Math.PI / 2;
  crossRoad.position.set(-0.2, 0.054, 0.2);
  crossRoad.receiveShadow = true;
  envGroup.add(crossRoad);
  disposables.push(crossRoadGeo);

  // Zebra Crosswalks
  const stripeGeo = new THREE.PlaneGeometry(0.18, 0.65);
  const stripeMat = new THREE.MeshStandardMaterial({ color: '#f4f4f5', roughness: 0.8 });
  for (let i = -3; i <= 3; i += 1) {
    const s = new THREE.Mesh(stripeGeo, stripeMat);
    s.rotation.x = -Math.PI / 2;
    s.position.set(-1.35, 0.06, 0.2 + i * 0.24);
    envGroup.add(s);
  }
  disposables.push(stripeGeo, stripeMat);

  // 4. Main Security Gatehouse at Campus Entrance
  const gateGeo = new THREE.BoxGeometry(1.1, 0.75, 0.9);
  const gateMat = new THREE.MeshStandardMaterial({ color: '#e4e4e7', roughness: 0.5 });
  const gateRoofGeo = new THREE.BoxGeometry(1.4, 0.1, 1.2);
  const gateRoofMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.4 });
  const gateHouse = new THREE.Mesh(gateGeo, gateMat);
  gateHouse.position.set(-11.8, 0.4, 1.75);
  gateHouse.castShadow = true;
  const gateRoof = new THREE.Mesh(gateRoofGeo, gateRoofMat);
  gateRoof.position.set(-11.8, 0.82, 1.75);
  gateRoof.castShadow = true;
  envGroup.add(gateHouse, gateRoof);
  disposables.push(gateGeo, gateMat, gateRoofGeo, gateRoofMat);

  // 5. Instanced Parking Lot Vehicles
  const carBodyGeo = new THREE.BoxGeometry(0.58, 0.22, 0.3);
  const carMat = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.65 });
  const carPositions = [
    [-10.2, 0.17, 2.3],
    [-9.4, 0.17, 2.3],
    [-8.6, 0.17, 2.3],
    [-7.8, 0.17, 2.3],
    [8.2, 0.17, -2.1],
    [9.0, 0.17, -2.1],
    [9.8, 0.17, -2.1],
  ];
  const carInstanced = new THREE.InstancedMesh(carBodyGeo, carMat, carPositions.length);
  carInstanced.castShadow = true;
  carInstanced.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const carColors = [
    new THREE.Color('#f8fafc'),
    new THREE.Color('#334155'),
    new THREE.Color('#94a3b8'),
    new THREE.Color('#dc2626'),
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

  // 6. Moving Real-World Vehicles (Trucks & Cars on Main Boulevard)
  const movingVehicles = [];
  const truckTrailerGeo = new THREE.BoxGeometry(1.1, 0.45, 0.44);
  const truckCabGeo = new THREE.BoxGeometry(0.36, 0.36, 0.42);
  const truckMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35, metalness: 0.3 });
  const cabMat = new THREE.MeshStandardMaterial({ color: '#E30613', roughness: 0.3, metalness: 0.5 });

  [-7, 4].forEach((startX, i) => {
    const vGroup = new THREE.Group();
    const trailer = new THREE.Mesh(truckTrailerGeo, truckMat);
    trailer.position.set(-0.2, 0.3, 0);
    trailer.castShadow = true;
    const cab = new THREE.Mesh(truckCabGeo, cabMat);
    cab.position.set(0.55, 0.25, 0);
    cab.castShadow = true;
    vGroup.add(trailer, cab);
    vGroup.position.set(startX, 0, i === 0 ? -0.25 : 0.65);
    vGroup.rotation.y = i === 0 ? 0 : Math.PI;
    envGroup.add(vGroup);
    movingVehicles.push({
      mesh: vGroup,
      dir: i === 0 ? 1 : -1,
      speed: i === 0 ? 0.025 : 0.032,
      minX: -14,
      maxX: 14,
    });
  });
  disposables.push(truckTrailerGeo, truckCabGeo, truckMat, cabMat);

  // 7. Real-World Walking People / Engineers on Campus Walkways
  const people = [];
  const torsoGeo = new THREE.CylinderGeometry(0.06, 0.07, 0.24, 8);
  const headGeo = new THREE.SphereGeometry(0.055, 8, 8);
  const coatMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.6 });
  const blueCoatMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.6 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#d6a37a', roughness: 0.7 });

  const walkerPaths = [
    { x: -6.2, z: 1.4, dir: 1, range: [-8.5, -1.8], speed: 0.012, blue: false },
    { x: -3.1, z: 1.4, dir: -1, range: [-7.5, -1.5], speed: 0.015, blue: true },
    { x: 1.8, z: -1.1, dir: 1, range: [0.6, 6.5], speed: 0.013, blue: false },
    { x: 4.5, z: 1.35, dir: -1, range: [0.8, 7.2], speed: 0.014, blue: true },
    { x: -0.9, z: -4.2, dir: 1, range: [-2.0, 1.0], speed: 0.011, blue: false },
  ];

  walkerPaths.forEach((wp, idx) => {
    const pGroup = new THREE.Group();
    const torso = new THREE.Mesh(torsoGeo, wp.blue ? blueCoatMat : coatMat);
    torso.position.y = 0.2;
    torso.castShadow = true;
    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.y = 0.38;
    head.castShadow = true;
    pGroup.add(torso, head);
    pGroup.position.set(wp.x, 0.04, wp.z);
    envGroup.add(pGroup);
    people.push({ mesh: pGroup, ...wp, phase: idx * 1.3 });
  });
  disposables.push(torsoGeo, headGeo, coatMat, blueCoatMat, skinMat);

  // 8. Instanced Campus Trees (Trunks + Lush Foliage)
  const treeCoords = [
    [-14.2, -9.2], [-11.0, -9.2], [-7.5, -9.2], [-4.5, -9.2], [4.5, -9.2], [7.8, -9.2], [11.5, -9.2], [14.2, -9.2],
    [-14.2, 9.2], [-10.5, 9.2], [-6.8, 9.2], [4.8, 9.2], [8.5, 9.2], [12.4, 9.2],
    [-14.5, -3.5], [-14.5, 3.8], [14.5, -3.8], [14.5, 4.2],
  ];
  const trunkGeo = new THREE.CylinderGeometry(0.08, 0.11, 0.6, 8);
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#5c4033', roughness: 0.9 });
  const canopyGeo = new THREE.DodecahedronGeometry(0.46, 1);
  const canopyMat = new THREE.MeshStandardMaterial({ color: '#2d6a3e', roughness: 0.8 });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCoords.length);
  trunks.castShadow = true;
  canopies.castShadow = true;
  canopies.receiveShadow = true;

  treeCoords.forEach(([x, z], i) => {
    dummy.position.set(x, 0.3, z);
    dummy.rotation.set(0, i * 0.7, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, 0.78, z);
    const s = 0.88 + (i % 3) * 0.16;
    dummy.scale.set(s, s * 1.12, s);
    dummy.updateMatrix();
    canopies.setMatrixAt(i, dummy.matrix);
  });
  envGroup.add(trunks, canopies);
  disposables.push(trunkGeo, trunkMat, canopyGeo, canopyMat);

  // 9. Instanced Streetlights along Main Boulevard
  const poleCoords = [-11, -7, -3, 2, 6, 10];
  const poleGeo = new THREE.CylinderGeometry(0.03, 0.04, 1.25, 6);
  const poleMat = new THREE.MeshStandardMaterial({ color: '#52525b', metalness: 0.7, roughness: 0.35 });
  const lampGeo = new THREE.BoxGeometry(0.18, 0.05, 0.1);
  const lampMat = new THREE.MeshStandardMaterial({
    color: '#FFE599',
    emissive: '#F5C451',
    emissiveIntensity: 0.8,
  });

  const poles = new THREE.InstancedMesh(poleGeo, poleMat, poleCoords.length * 2);
  const lamps = new THREE.InstancedMesh(lampGeo, lampMat, poleCoords.length * 2);
  poles.castShadow = true;

  let idx = 0;
  poleCoords.forEach((x) => {
    [-0.95, 1.35].forEach((z) => {
      dummy.position.set(x, 0.65, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      poles.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(x, 1.26, z + (z < 0 ? 0.06 : -0.06));
      dummy.updateMatrix();
      lamps.setMatrixAt(idx, dummy.matrix);
      idx += 1;
    });
  });
  envGroup.add(poles, lamps);
  disposables.push(poleGeo, poleMat, lampGeo, lampMat);

  // 10. Perimeter Security Fencing
  const fenceMat = new THREE.MeshStandardMaterial({ color: '#52525b', metalness: 0.6, roughness: 0.4 });
  const railGeoH = new THREE.BoxGeometry(30.4, 0.04, 0.04);
  const railGeoV = new THREE.BoxGeometry(0.04, 0.04, 21.4);
  [
    [0, 0.42, -10.7, railGeoH],
    [0, 0.42, 10.7, railGeoH],
    [-15.2, 0.42, 0, railGeoV],
    [15.2, 0.42, 0, railGeoV],
  ].forEach(([x, y, z, g]) => {
    const rail = new THREE.Mesh(g, fenceMat);
    rail.position.set(x, y, z);
    envGroup.add(rail);
  });
  disposables.push(fenceMat, railGeoH, railGeoV);

  const updateLiveTraffic = (elapsed) => {
    movingVehicles.forEach((v) => {
      v.mesh.position.x += v.dir * v.speed;
      if (v.dir > 0 && v.mesh.position.x > v.maxX) v.mesh.position.x = v.minX;
      if (v.dir < 0 && v.mesh.position.x < v.minX) v.mesh.position.x = v.maxX;
    });

    people.forEach((p) => {
      p.mesh.position.x += p.dir * p.speed;
      p.mesh.position.y = 0.04 + Math.abs(Math.sin(elapsed * 7 + p.phase)) * 0.025;
      if (p.mesh.position.x > p.range[1]) p.dir = -1;
      if (p.mesh.position.x < p.range[0]) p.dir = 1;
    });
  };

  return { envGroup, lampMat, updateLiveTraffic };
}
