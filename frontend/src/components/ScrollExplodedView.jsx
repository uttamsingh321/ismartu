import { useRef, useState } from 'react';
import { Layers, Play, Sparkles, X } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';

const EXPLODED_LAYERS = [
  {
    id: 'frontpanel',
    index: '01',
    name: 'Front Glass Panel & Bezel Frame',
    spec: 'Ultra-Thin Bezel, Ear-Speaker Mesh & Under-Display Sensor Cutout',
    image: '/ismartu-images/hardware/phone-front-panel.jpg',
    border: 'border-cyan-400/70',
    offsetMultiplier: -175,
  },
  {
    id: 'display',
    index: '02',
    name: 'Curved AMOLED Display Core',
    spec: 'ISO Class 7 Optical Bonding · 120Hz Touch Digitizer',
    image: '/ismartu-images/hardware/phone-front-oled.jpg',
    border: 'border-sky-400/70',
    offsetMultiplier: -125,
  },
  {
    id: 'midframe',
    index: '03',
    name: 'CNC Aluminum Mid-Frame & Vapor Chamber',
    spec: 'Precision Thermal Vapor Chamber & Structural Chassis',
    image: '/ismartu-images/hardware/phone-cnc-chassis.jpg',
    border: 'border-neutral-300/70',
    offsetMultiplier: -75,
  },
  {
    id: 'pcba',
    index: '04',
    name: '5G Mainboard PCBA (FUJI NXT SMT)',
    spec: '01005 / PoP Stacked SoC · 3D AOI & Nitrogen Reflow',
    image: '/ismartu-images/hardware/phone-pcba-board.jpg',
    border: 'border-emerald-400/70',
    offsetMultiplier: -25,
  },
  {
    id: 'battery',
    index: '05',
    name: '5000mAh High-Density Li-Po Cell',
    spec: 'Isolated Battery Safety Zone · Fast-Charge Protection IC',
    image: '/ismartu-images/hardware/phone-battery-pack.jpg',
    border: 'border-amber-400/70',
    offsetMultiplier: 25,
  },
  {
    id: 'camera',
    index: '06',
    name: 'Multi-Lens OIS Camera Array',
    spec: 'Cleanroom Sensor Alignment & Laser Autofocus Calibration',
    image: '/ismartu-images/hardware/phone-camera-module.jpg',
    border: 'border-[#E30613]/80',
    offsetMultiplier: 75,
  },
  {
    id: 'screws',
    index: '07',
    name: 'Precision Micro Screws & EMI Clips',
    spec: 'Automated Torque-Controlled Torx/Phillips Fasteners & Standoffs',
    image: '/ismartu-images/hardware/phone-micro-screws.jpg',
    border: 'border-yellow-400/70',
    offsetMultiplier: 125,
  },
  {
    id: 'backcover',
    index: '08',
    name: 'Matte Titanium Rear Glass Back Panel',
    spec: 'Precision-Milled Camera Bezel · Ultrasonic Sealing & Serialization',
    image: '/ismartu-images/hardware/phone-back-panel.jpg',
    border: 'border-indigo-400/70',
    offsetMultiplier: 175,
  },
];

export default function ScrollExplodedView() {
  const containerRef = useRef(null);
  const scrollProgress = useScrollProgress(containerRef);
  const [manualOverride, setManualOverride] = useState(null);
  const [activeLayerId, setActiveLayerId] = useState('pcba');
  const [showVideo, setShowVideo] = useState(false);

  const explodeAmount = manualOverride !== null ? manualOverride : scrollProgress;
  const activeLayer =
    EXPLODED_LAYERS.find((l) => l.id === activeLayerId) || EXPLODED_LAYERS[2];

  return (
    <section
      ref={containerRef}
      className="relative h-[230vh] border-t border-white/10 bg-[#0A0A0B] text-white"
      aria-label="Scroll-driven exploded view animation"
    >
      <div className="sticky top-16 flex h-[calc(100dvh-4rem)] items-center overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
          {/* Left: Info & Layer Preview */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
              <Layers className="h-3.5 w-3.5" />
              Scroll-Driven Exploded View Animation
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Inside Every Flagship Build<span className="text-[#E30613]">.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              Scroll to separate all 8 internal hardware layers—from front glass bezel, AMOLED,
              and 5G PCBA to OIS optics, micro-screw fasteners, and rear titanium glass.
            </p>

            {/* Manual Scrub / Reset */}
            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3.5">
              <div className="flex items-center justify-between font-mono text-[11px] text-neutral-300">
                <span>EXPLOSION FACTOR</span>
                <span className="text-[#F5C451]">{Math.round(explodeAmount * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round(explodeAmount * 100)}
                onChange={(e) => setManualOverride(Number(e.target.value) / 100)}
                aria-label="Exploded view separation"
                className="mt-2 w-full accent-[#E30613]"
              />
              {manualOverride !== null && (
                <button
                  type="button"
                  onClick={() => setManualOverride(null)}
                  className="mt-1.5 text-[11px] font-semibold text-[#F5C451] hover:underline"
                >
                  Sync back to scroll
                </button>
              )}
            </div>

            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowVideo((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E30613] hover:bg-[#E30613]/15"
              >
                {showVideo ? <X className="h-3.5 w-3.5 text-[#E30613]" /> : <Play className="h-3.5 w-3.5 text-[#F5C451]" />}
                {showVideo ? 'Back to 3D Exploded View' : 'Watch Hardware Showcase Video'}
              </button>
            </div>

            {/* Active Layer Card with Real Hardware Image */}
            <div className="mt-4 flex items-center gap-4 rounded-xl border border-[#E30613]/50 bg-[#12131a] p-4">
              <img
                src={activeLayer.image}
                alt={activeLayer.name}
                className="h-20 w-24 shrink-0 rounded-lg border border-white/15 bg-black object-cover"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#E30613] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Layer {activeLayer.index}
                </div>
                <div className="mt-1 text-sm font-bold text-white">{activeLayer.name}</div>
                <div className="mt-1 text-xs text-neutral-400">{activeLayer.spec}</div>
              </div>
            </div>
          </div>

          {/* Right: 3D Isometric Exploded Stack or Generated Hardware Video */}
          <div className="relative flex h-[430px] items-center justify-center sm:h-[500px] lg:col-span-7">
            {showVideo ? (
              <div className="w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
                <video
                  src="/videos/smartphone-hardware-showcase.mp4"
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="aspect-video w-full object-cover"
                />
              </div>
            ) : (
              <div
                className="relative h-56 w-64 sm:h-64 sm:w-72"
                style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
              >
                {EXPLODED_LAYERS.map((layer) => {
                  const ty = layer.offsetMultiplier * explodeAmount;
                  const isSelected = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      onMouseEnter={() => setActiveLayerId(layer.id)}
                      className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#0e0f14] p-4 text-left transition-shadow duration-200 ${
                        layer.border
                      } ${
                        isSelected
                          ? 'ring-2 ring-white/90 shadow-[0_0_32px_rgba(227,6,19,0.45)]'
                          : 'shadow-xl'
                      }`}
                      style={{
                        transform: `translateY(${ty}px) rotateX(58deg) rotateZ(-28deg)`,
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      <img
                        src={layer.image}
                        alt={layer.name}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />
                      <div className="relative flex items-center justify-between">
                        <span className="rounded bg-black/60 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F5C451] backdrop-blur-xs">
                          LAYER {layer.index}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#E30613]" />
                      </div>
                      <div className="relative">
                        <div className="text-xs font-bold text-white drop-shadow sm:text-sm">
                          {layer.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
