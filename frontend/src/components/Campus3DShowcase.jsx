import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { ArrowUpRight, Box, Building2, Layers, RotateCw } from 'lucide-react';
import { buildCampusEnvironment } from './campus3d/buildCampusEnvironment';
import { buildFactoryBuilding } from './campus3d/buildFactoryBuilding';

const BUILDINGS = [
  {
    id: 'd198',
    code: 'D-198',
    name: 'Campus 01 · Sector 63',
    year: '2017',
    focus: 'Flagship SMT & Smartphone Assembly',
    floors: '4 Floors · ESD S20.20 Cleanroom',
    lines: '14 High-Speed SMT + Final Assembly Lines',
    pos: [-6.4, 0, -3.4],
    size: [4.2, 2.5, 3.1],
    stories: 4,
  },
  {
    id: 'd197',
    code: 'D-197',
    name: 'Campus 02 · Sector 63',
    year: '2019',
    focus: 'TWS Earbuds & Wearable Audio',
    floors: '3 Floors · Acoustic Test Chambers',
    lines: '10 Automated Audio & Battery Lines',
    pos: [-5.8, 0, 3.6],
    size: [3.8, 2.0, 2.9],
    stories: 3,
  },
  {
    id: 'd199',
    code: 'D-199',
    name: 'Campus 03 · Sector 63',
    year: '2020',
    focus: 'Smart Speakers & Multi-Line PCBA',
    floors: '4 Floors · 3D AOI & SPI Inspection',
    lines: '12 PCBA & Speaker Integration Lines',
    pos: [2.2, 0, -3.5],
    size: [4.4, 2.8, 3.2],
    stories: 4,
  },
  {
    id: 'c39',
    code: 'C-39',
    name: 'Campus 04 · Phase II',
    year: '2024',
    focus: 'Smart TVs, RF Lab & Smart Warehouse',
    floors: '5 Floors · Automated Logistics Hub',
    lines: '16 Large-Format Display & RF Lines',
    pos: [3.8, 0, 3.8],
    size: [5.0, 3.5, 3.5],
    stories: 5,
  },
];

const CAMERA_PRESETS = [
  { id: 'iso', label: 'Isometric 3D', pos: [14.5, 11.2, 16.5] },
  { id: 'front', label: 'Elevation', pos: [0.5, 5.2, 20.5] },
  { id: 'aerial', label: 'Aerial Plan', pos: [0.2, 22.5, 6.2] },
];

export default function Campus3DShowcase({ onNavigatePage }) {
  const [selectedId, setSelectedId] = useState('c39');
  const [hoveredId, setHoveredId] = useState(null);
  const [cameraPreset, setCameraPreset] = useState(CAMERA_PRESETS[0]);

  const canvasWrapRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const buildingRefs = useRef({});

  const selected = BUILDINGS.find((b) => b.id === selectedId) || BUILDINGS[3];

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 460;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090a0e');
    scene.fog = new THREE.Fog('#090a0e', 28, 56);

    // HDRI-style PBR Environment Reflections via PMREMGenerator
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.2, 120);
    camera.position.set(...CAMERA_PRESETS[0].pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minDistance = 8;
    controls.maxDistance = 34;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.target.set(0, 1.0, 0);
    controls.update();
    controlsRef.current = controls;

    // Cinematic 3-Point Architectural Lighting
    const hemiLight = new THREE.HemisphereLight('#dbeafe', '#18181b', 0.75);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff2d6', 2.4);
    sunLight.position.set(16, 24, 15);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 4;
    sunLight.shadow.camera.far = 65;
    sunLight.shadow.camera.left = -18;
    sunLight.shadow.camera.right = 18;
    sunLight.shadow.camera.top = 18;
    sunLight.shadow.camera.bottom = -18;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#60a5fa', 0.6);
    rimLight.position.set(-16, 10, -14);
    scene.add(rimLight);

    const disposables = [];
    buildCampusEnvironment(scene, disposables);

    const buildingsGroup = new THREE.Group();
    scene.add(buildingsGroup);

    const clickableMeshes = [];
    const builtMap = {};
    BUILDINGS.forEach((b) => {
      const built = buildFactoryBuilding(b, buildingsGroup, disposables);
      clickableMeshes.push(built.body);
      builtMap[b.id] = built;
    });
    buildingRefs.current = builtMap;

    // Raycaster for hover + click selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      const hitId = hits.length > 0 ? hits[0].object.userData.buildingId : null;
      setHoveredId(hitId);
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };

    const onPointerUp = (e) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) < 5) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0 && hits[0].object.userData.buildingId) {
          setSelectedId(hits[0].object.userData.buildingId);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let isVisible = true;
    const renderLoop = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      controls.update();
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          rafId = window.requestAnimationFrame(renderLoop);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    renderLoop();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      envRT.dispose();
      pmrem.dispose();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Subtle premium highlight on selected / hovered building
  useEffect(() => {
    Object.entries(buildingRefs.current).forEach(([id, obj]) => {
      const isSelected = id === selectedId;
      const isHovered = id === hoveredId && !isSelected;

      obj.accentMat.color.set(isSelected ? '#F5C451' : isHovered ? '#E30613' : '#3f3f46');
      obj.accentMat.emissive.set(isSelected ? '#F5C451' : isHovered ? '#E30613' : '#000000');
      obj.accentMat.emissiveIntensity = isSelected ? 1.5 : isHovered ? 0.9 : 0;

      gsap.to(obj.bGroup.scale, {
        y: isSelected ? 1.03 : isHovered ? 1.015 : 1,
        duration: 0.35,
        ease: 'power2.out',
      });
    });
  }, [selectedId, hoveredId]);

  const handlePresetClick = (preset) => {
    setCameraPreset(preset);
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    gsap.to(camera.position, {
      x: preset.pos[0],
      y: preset.pos[1],
      z: preset.pos[2],
      duration: 0.9,
      ease: 'power3.out',
      onUpdate: () => controls.update(),
    });
  };

  const handleRotateStep = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    const angle = Math.PI / 4;
    const nx = camera.position.x * Math.cos(angle) - camera.position.z * Math.sin(angle);
    const nz = camera.position.x * Math.sin(angle) + camera.position.z * Math.cos(angle);
    gsap.to(camera.position, {
      x: nx,
      z: nz,
      duration: 0.75,
      ease: 'power2.out',
      onUpdate: () => controls.update(),
    });
  };

  return (
    <section className="border-y border-neutral-800 bg-[#0A0A0B] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
              <Box className="h-3.5 w-3.5" />
              PBR 3D Architectural Campus Twin
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Noida 3D Campus Architecture<span className="text-[#E30613]">.</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-400">
              Drag to orbit, scroll to zoom, or click any 3D facility building to inspect its
              manufacturing lines, cleanroom specs, and production focus.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CAMERA_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  cameraPreset.id === preset.id
                    ? 'bg-[#E30613] text-white'
                    : 'border border-white/15 bg-white/5 text-neutral-300 hover:bg-white/10'
                }`}
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleRotateStep}
              aria-label="Rotate 3D campus"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs font-semibold text-neutral-300 hover:bg-white/10"
            >
              <RotateCw className="h-3.5 w-3.5" />
              Rotate
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Three.js PBR 3D Campus Viewport */}
          <div className="relative h-[400px] overflow-hidden rounded-3xl border border-white/10 bg-[#090a0e] sm:h-[470px] lg:col-span-7">
            <div ref={canvasWrapRef} className="h-full w-full" />
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-white/10 bg-black/75 px-3 py-1.5 font-mono text-[11px] text-neutral-300 backdrop-blur-xs">
              ACTIVE: <span className="font-bold text-[#F5C451]">{selected.code}</span> ·{' '}
              {selected.name} · <span className="text-neutral-400">Drag to Orbit</span>
            </div>
          </div>

          {/* Right Architectural Spec Panel */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="grid grid-cols-2 gap-2.5">
              {BUILDINGS.map((b) => {
                const active = b.id === selected.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedId(b.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                      active
                        ? 'border-[#F5C451] bg-[#F5C451]/10 text-white'
                        : 'border-white/10 bg-white/5 text-neutral-300 hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-[#F5C451]">{b.code}</div>
                    <div className="mt-0.5 text-xs font-semibold">{b.year} Facility</div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#F5C451] uppercase">
                  <Building2 className="h-4 w-4" />
                  {selected.name}
                </span>
                <span className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-xs text-neutral-200">
                  Est. {selected.year}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-white">{selected.focus}</h3>

              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm text-neutral-300">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 shrink-0 text-[#E30613]" />
                  <span>{selected.floors}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Box className="h-4 w-4 shrink-0 text-[#E30613]" />
                  <span>{selected.lines}</span>
                </div>
              </div>

              {onNavigatePage && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigatePage('process')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E30613] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c20510]"
                  >
                    Explore Factory Process
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('about')}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Campus Timeline
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
