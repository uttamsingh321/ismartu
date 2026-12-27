import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Box, Cpu } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';

const MODEL_STAGES = [
  {
    step: '01',
    title: 'Curved AMOLED & Glass Assembly',
    detail: 'ISO Class 7 cleanroom optical bonding with 120Hz touch digitizer.',
    image: '/ismartu-images/hardware/phone-front-oled.jpg',
  },
  {
    step: '02',
    title: 'CNC Chassis & Vapor Chamber',
    detail: 'Precision anodized aluminum mid-frame with integrated copper thermal dissipation.',
    image: '/ismartu-images/hardware/phone-cnc-chassis.jpg',
  },
  {
    step: '03',
    title: 'PoP Stacked 5G SoC & PCBA',
    detail: '01005 micro-components placed on 14 FUJI NXT III/II high-speed SMT lines.',
    image: '/ismartu-images/hardware/phone-pcba-board.jpg',
  },
  {
    step: '04',
    title: 'OIS Multi-Camera & 5000mAh Cell',
    detail: 'Sapphire optical alignment, isolated battery safety & SAP + MOM serialization.',
    image: '/ismartu-images/hardware/phone-camera-module.jpg',
  },
];

const LAYER_CONFIGS = [
  {
    id: 'front-panel',
    image: '/ismartu-images/hardware/phone-front-panel.jpg',
    baseZ: 0.1,
    explodeZ: 1.2,
    frameColor: 0x0ea5e9,
  },
  {
    id: 'chassis',
    image: '/ismartu-images/hardware/phone-cnc-chassis.jpg',
    baseZ: 0.05,
    explodeZ: 0.65,
    frameColor: 0x4b5563,
  },
  {
    id: 'pcba',
    image: '/ismartu-images/hardware/phone-pcba-board.jpg',
    baseZ: 0.01,
    explodeZ: 0.15,
    frameColor: 0x065f46,
  },
  {
    id: 'battery',
    image: '/ismartu-images/hardware/phone-battery-pack.jpg',
    baseZ: -0.03,
    explodeZ: -0.35,
    frameColor: 0x374151,
  },
  {
    id: 'camera',
    image: '/ismartu-images/hardware/phone-camera-module.jpg',
    baseZ: -0.07,
    explodeZ: -0.8,
    frameColor: 0x7f1d1d,
  },
  {
    id: 'screws',
    image: '/ismartu-images/hardware/phone-micro-screws.jpg',
    baseZ: -0.1,
    explodeZ: -1.15,
    frameColor: 0xb45309,
  },
  {
    id: 'back-panel',
    image: '/ismartu-images/hardware/phone-back-panel.jpg',
    baseZ: -0.13,
    explodeZ: -1.5,
    frameColor: 0x1e293b,
  },
];

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

export default function ScrollDriven3DModel() {
  const containerRef = useRef(null);
  const canvasHostRef = useRef(null);
  const progressRef = useRef(0);
  const progress = useScrollProgress(containerRef);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const activeStageIndex = Math.min(
    MODEL_STAGES.length - 1,
    Math.floor(progress * MODEL_STAGES.length),
  );

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = host.clientWidth || 520;
    const height = host.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.05, 5.8);

    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xe30613, 2.4, 16);
    rimLight.position.set(-3.5, -2, 3);
    scene.add(rimLight);

    const textureLoader = new THREE.TextureLoader();
    const loadedTextures = [];

    const deviceGroup = new THREE.Group();
    scene.add(deviceGroup);

    const cardW = 1.7;
    const cardH = 2.25;
    const bevelGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(cardW, cardH, 0.14), {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 3,
    });
    bevelGeo.center();

    const faceGeo = new THREE.PlaneGeometry(cardW - 0.06, cardH - 0.06);

    const layerGroups = LAYER_CONFIGS.map((cfg) => {
      const group = new THREE.Group();
      const tex = textureLoader.load(cfg.image);
      tex.colorSpace = THREE.SRGBColorSpace;
      // Preserve natural 1:1 studio framing without squishing
      tex.repeat.set(0.76, 1);
      tex.offset.set(0.12, 0);
      loadedTextures.push(tex);

      const rimMat = new THREE.MeshStandardMaterial({
        color: cfg.frameColor,
        metalness: 0.85,
        roughness: 0.25,
      });
      const rimMesh = new THREE.Mesh(bevelGeo, rimMat);
      group.add(rimMesh);

      const faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.2,
        metalness: 0.1,
        emissive: 0xffffff,
        emissiveMap: tex,
        emissiveIntensity: 0.35,
      });

      const frontFace = new THREE.Mesh(faceGeo, faceMat);
      frontFace.position.z = 0.018;
      group.add(frontFace);

      const backFace = new THREE.Mesh(faceGeo, faceMat);
      backFace.rotation.y = Math.PI;
      backFace.position.z = -0.018;
      group.add(backFace);

      deviceGroup.add(group);
      return { group, cfg };
    });

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth || 520;
      const h = host.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const renderLoop = (time) => {
      const p = progressRef.current;
      const explode = Math.sin(p * Math.PI);

      layerGroups.forEach(({ group, cfg }) => {
        group.position.z = cfg.baseZ + explode * cfg.explodeZ;
      });

      // Smooth 3/4 isometric orbit so every photorealistic layer is clearly legible
      const targetRotY = -0.45 + p * Math.PI * 1.45;
      const targetRotX = 0.16 + Math.sin(p * Math.PI) * 0.18;
      deviceGroup.rotation.y += (targetRotY - deviceGroup.rotation.y) * 0.12;
      deviceGroup.rotation.x += (targetRotX - deviceGroup.rotation.x) * 0.12;
      deviceGroup.position.y = Math.sin(time * 0.0018) * 0.035;

      camera.position.z = 5.8 - explode * 0.35;

      renderer.render(scene, camera);
      animId = window.requestAnimationFrame(renderLoop);
    };
    animId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      loadedTextures.forEach((t) => t.dispose());
      bevelGeo.dispose();
      faceGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[220vh] border-t border-white/10 bg-[#070709] text-white"
      aria-label="Scroll-driven 3D hardware model animation"
    >
      <div className="sticky top-16 flex h-[calc(100dvh-4rem)] items-center overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
          {/* Left: Three.js 3D Viewport */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#12131b] to-[#08090d] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#F5C451] uppercase">
                  <Box className="h-3.5 w-3.5" />
                  Scroll-Driven 3D WebGL Model
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  ORBIT {Math.round(progress * 260)}°
                </span>
              </div>
              <div ref={canvasHostRef} className="h-[360px] w-full sm:h-[440px]" />
            </div>
          </div>

          {/* Right: Scroll-Synced Engineering Stages with Real Hardware Thumbnails */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <Cpu className="h-3.5 w-3.5" />
              360° Hardware Engineering
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Scroll to Orbit Our 5G Architecture<span className="text-[#E30613]">.</span>
            </h2>

            <div className="mt-6 space-y-3">
              {MODEL_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <div
                    key={stage.step}
                    className={`flex items-center gap-4 rounded-xl border p-3.5 transition-all duration-300 ${
                      isActive
                        ? 'border-[#E30613] bg-white/8 shadow-lg'
                        : 'border-white/10 bg-white/[0.02] opacity-60'
                    }`}
                  >
                    <img
                      src={stage.image}
                      alt={stage.title}
                      className="h-14 w-16 shrink-0 rounded-lg border border-white/15 object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isActive ? 'text-[#F5C451]' : 'text-neutral-500'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="truncate text-sm font-bold text-white">
                          {stage.title}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
