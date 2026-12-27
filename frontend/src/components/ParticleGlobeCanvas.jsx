import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const GLOBE_VERTEX = `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    float pulse = sin(uTime * 1.4 + aPhase) * 0.03;
    pos *= (1.0 + pulse);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (210.0 / -mvPosition.z);

    float depthFade = clamp((mvPosition.z + 5.5) / 4.2, 0.25, 1.0);
    vAlpha = depthFade * (0.72 + 0.28 * sin(uTime * 1.8 + aPhase));
  }
`;

const PARTICLE_FRAGMENT = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 1.8);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

const WAVE_VERTEX = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;

    float wave1 = sin(pos.x * 0.65 + uTime * 0.85) * 0.38;
    float wave2 = cos(pos.z * 0.75 + uTime * 0.65) * 0.28;
    float ripple = sin(length(pos.xz - uMouse * 2.5) * 1.5 - uTime * 1.5) * 0.14;
    pos.y += wave1 + wave2 + ripple;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (180.0 / -mvPosition.z);

    float distFade = 1.0 - smoothstep(2.5, 9.5, length(pos.xz));
    vAlpha = distFade * (0.45 + 0.35 * sin(uTime + aPhase));
  }
`;

export default function ParticleGlobeCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7.6);

    const rootGroup = new THREE.Group();
    const isDesktop = width >= 1024;
    rootGroup.position.set(isDesktop ? 1.85 : 0, isDesktop ? 0.15 : 0.35, 0);
    scene.add(rootGroup);

    const goldBright = new THREE.Color('#FFE599');
    const goldCore = new THREE.Color('#F5C451');
    const goldDeep = new THREE.Color('#B8860B');
    const crimsonAccent = new THREE.Color('#E30613');

    // 1. 3D Particle Globe (Fibonacci sphere + continental density modulation)
    const globeCount = 2800;
    const globePositions = new Float32Array(globeCount * 3);
    const globeScales = new Float32Array(globeCount);
    const globePhases = new Float32Array(globeCount);
    const globeColors = new Float32Array(globeCount * 3);

    const radius = 2.05;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < globeCount; i += 1) {
      const y = 1 - (i / (globeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      // Pseudo-continental clustering
      const cluster =
        Math.sin(x * 3.8 + 0.5) * Math.cos(y * 3.2) + Math.sin(z * 4.1 - y * 2.0);
      const isHighlight = cluster > 0.45;

      const radialJitter = isHighlight ? 1.015 : 0.992;
      globePositions[i * 3] = x * radius * radialJitter;
      globePositions[i * 3 + 1] = y * radius * radialJitter;
      globePositions[i * 3 + 2] = z * radius * radialJitter;

      globeScales[i] = isHighlight ? 0.24 + Math.random() * 0.28 : 0.1 + Math.random() * 0.12;
      globePhases[i] = Math.random() * Math.PI * 2;

      const c =
        Math.random() > 0.96
          ? crimsonAccent
          : isHighlight
            ? Math.random() > 0.45
              ? goldBright
              : goldCore
            : goldDeep;
      globeColors[i * 3] = c.r;
      globeColors[i * 3 + 1] = c.g;
      globeColors[i * 3 + 2] = c.b;
    }

    const globeGeo = new THREE.BufferGeometry();
    globeGeo.setAttribute('position', new THREE.BufferAttribute(globePositions, 3));
    globeGeo.setAttribute('aScale', new THREE.BufferAttribute(globeScales, 1));
    globeGeo.setAttribute('aPhase', new THREE.BufferAttribute(globePhases, 1));
    globeGeo.setAttribute('aColor', new THREE.BufferAttribute(globeColors, 3));

    const globeMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader: GLOBE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const globePoints = new THREE.Points(globeGeo, globeMat);
    rootGroup.add(globePoints);

    // 2. Orbital Particle Rings
    const createOrbitalRing = (ringRadius, count, tiltX, tiltZ) => {
      const pos = new Float32Array(count * 3);
      const scales = new Float32Array(count);
      const phases = new Float32Array(count);
      const colors = new Float32Array(count * 3);

      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
        const spread = (Math.random() - 0.5) * 0.22;
        pos[i * 3] = Math.cos(angle) * (ringRadius + spread);
        pos[i * 3 + 1] = (Math.random() - 0.5) * 0.07;
        pos[i * 3 + 2] = Math.sin(angle) * (ringRadius + spread);
        scales[i] = 0.14 + Math.random() * 0.22;
        phases[i] = Math.random() * Math.PI * 2;
        const c = Math.random() > 0.5 ? goldBright : goldCore;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
      geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
      geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

      const pts = new THREE.Points(geo, globeMat);
      pts.rotation.set(tiltX, 0, tiltZ);
      return { pts, geo };
    };

    const ring1 = createOrbitalRing(2.95, 950, 0.38, -0.26);
    const ring2 = createOrbitalRing(3.35, 650, -0.24, 0.42);
    rootGroup.add(ring1.pts);
    rootGroup.add(ring2.pts);

    // 3. Volumetric Particle Waves beneath the globe
    const waveCount = 1800;
    const wavePos = new Float32Array(waveCount * 3);
    const waveScales = new Float32Array(waveCount);
    const wavePhases = new Float32Array(waveCount);
    const waveColors = new Float32Array(waveCount * 3);

    for (let i = 0; i < waveCount; i += 1) {
      wavePos[i * 3] = (Math.random() - 0.5) * 16;
      wavePos[i * 3 + 1] = -2.25 + (Math.random() - 0.5) * 0.35;
      wavePos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      waveScales[i] = 0.12 + Math.random() * 0.24;
      wavePhases[i] = Math.random() * Math.PI * 2;
      const c = Math.random() > 0.35 ? goldCore : goldDeep;
      waveColors[i * 3] = c.r;
      waveColors[i * 3 + 1] = c.g;
      waveColors[i * 3 + 2] = c.b;
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePos, 3));
    waveGeo.setAttribute('aScale', new THREE.BufferAttribute(waveScales, 1));
    waveGeo.setAttribute('aPhase', new THREE.BufferAttribute(wavePhases, 1));
    waveGeo.setAttribute('aColor', new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uMouse: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: WAVE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);

    // Mouse-reactive tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 680;
      const desktop = w >= 1024;
      rootGroup.position.set(desktop ? 1.85 : 0, desktop ? 0.15 : 0.35, 0);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const elapsed = (performance.now() - startTime) * 0.001;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      globeMat.uniforms.uTime.value = elapsed;
      waveMat.uniforms.uTime.value = elapsed;
      waveMat.uniforms.uMouse.value.set(currentMouse.x, currentMouse.y);

      if (!prefersReducedMotion) {
        globePoints.rotation.y = elapsed * 0.12 + currentMouse.x * 0.35;
        globePoints.rotation.x = currentMouse.y * 0.2;
        ring1.pts.rotation.y = elapsed * 0.18;
        ring2.pts.rotation.y = -elapsed * 0.14;
      }

      camera.position.x = currentMouse.x * 0.35;
      camera.position.y = 0.4 + currentMouse.y * 0.22;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (!prefersReducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId && !prefersReducedMotion) {
          rafId = window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    animate();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      globeGeo.dispose();
      ring1.geo.dispose();
      ring2.geo.dispose();
      waveGeo.dispose();
      globeMat.dispose();
      waveMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
