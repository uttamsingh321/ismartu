import { useRef } from 'react';
import { Cpu, Film } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';

const MODEL_STAGES = [
  {
    step: '01',
    angleLabel: 'LOW-ANGLE DOLLY IN',
    title: 'Curved AMOLED & Glass Assembly',
    detail: 'ISO Class 7 cleanroom optical bonding with 120Hz touch digitizer.',
    image: '/ismartu-images/hardware/phone-front-oled.jpg',
  },
  {
    step: '02',
    angleLabel: '3/4 ORBITAL PAN',
    title: 'CNC Chassis & Vapor Chamber',
    detail: 'Precision anodized aluminum mid-frame with integrated copper thermal dissipation.',
    image: '/ismartu-images/hardware/phone-cnc-chassis.jpg',
  },
  {
    step: '03',
    angleLabel: 'MACRO TOP-DOWN TILT',
    title: 'PoP Stacked 5G SoC & PCBA',
    detail: '01005 micro-components placed on 14 FUJI NXT III/II high-speed SMT lines.',
    image: '/ismartu-images/hardware/phone-pcba-board.jpg',
  },
  {
    step: '04',
    angleLabel: 'HERO WIDE REVEAL',
    title: 'OIS Multi-Camera & 5000mAh Cell',
    detail: 'Sapphire optical alignment, isolated battery safety & SAP + MOM serialization.',
    image: '/ismartu-images/hardware/phone-camera-module.jpg',
  },
];

export default function ScrollDriven3DModel() {
  const containerRef = useRef(null);
  const progress = useScrollProgress(containerRef);

  const activeStageIndex = Math.min(
    MODEL_STAGES.length - 1,
    Math.floor(progress * MODEL_STAGES.length),
  );
  const activeStage = MODEL_STAGES[activeStageIndex];

  // Smoothly shift only the camera angle (tilt, pan, dolly zoom) as you scroll
  // while the 1080p video plays smoothly & continuously without scrubbing stutter
  const rotY = Math.sin(progress * Math.PI * 2) * 7.5;
  const rotX = Math.cos(progress * Math.PI * 1.5) * 4.5;
  const scale = 1.04 + Math.sin(progress * Math.PI) * 0.08;
  const panX = Math.sin(progress * Math.PI * 2) * -12;
  const panY = Math.cos(progress * Math.PI) * 7;

  return (
    <section
      ref={containerRef}
      className="relative h-[220vh] border-t border-white/10 bg-[#070709] text-white"
      aria-label="Cinematic hardware assembly showcase"
    >
      <div className="sticky top-16 flex h-[calc(100dvh-4rem)] items-center overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
          {/* Left: Continuous 1080p Video with Cinematic Scroll-Driven Camera Angles */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0c0d12] px-5 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#F5C451] uppercase">
                  <Film className="h-3.5 w-3.5" />
                  Cinematic Assembly Sequence · 1080p
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  {activeStage.angleLabel}
                </span>
              </div>

              <div
                className="relative aspect-video w-full overflow-hidden bg-black"
                style={{ perspective: '1200px' }}
              >
                <video
                  src="/videos/smartphone-hardware-showcase.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="h-full w-full object-cover transition-transform duration-200 ease-out will-change-transform"
                  style={{
                    transform: `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(
                      2,
                    )}deg) translate3d(${panX.toFixed(1)}px, ${panY.toFixed(
                      1,
                    )}px, 0) scale(${scale.toFixed(3)})`,
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-wider text-[#E30613] uppercase">
                      CAM {activeStage.step} · {activeStage.angleLabel}
                    </div>
                    <div className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">
                      {activeStage.title}
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-1 w-full bg-neutral-900">
                <div
                  className="h-full bg-[#E30613] transition-all duration-150"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Scroll-Synced Engineering Stages */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <Cpu className="h-3.5 w-3.5" />
              Mechanical Assembly
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Cinematic 5G Architecture<span className="text-[#E30613]">.</span>
            </h2>

            <div className="mt-5 space-y-3">
              {MODEL_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <div
                    key={stage.step}
                    className={`flex items-center gap-3.5 rounded-xl border p-3 transition-all duration-300 ${
                      isActive
                        ? 'border-[#E30613] bg-white/8 shadow-lg'
                        : 'border-white/10 bg-white/[0.02] opacity-60'
                    }`}
                  >
                    <img
                      src={stage.image}
                      alt={stage.title}
                      className="h-12 w-14 shrink-0 rounded-lg border border-white/15 object-cover"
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
                      <p className="mt-0.5 text-xs leading-relaxed text-neutral-300">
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
