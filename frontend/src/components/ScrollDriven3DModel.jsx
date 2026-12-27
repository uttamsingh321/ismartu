import { useEffect, useRef, useState } from 'react';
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
  const videoRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const progress = useScrollProgress(containerRef);

  const activeStageIndex = Math.min(
    MODEL_STAGES.length - 1,
    Math.floor(progress * MODEL_STAGES.length),
  );
  const activeStage = MODEL_STAGES[activeStageIndex];

  // Scrub video playback frame-by-frame with scroll progress
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const targetTime = Math.min(duration - 0.05, Math.max(0, progress * duration));
    if (Math.abs(video.currentTime - targetTime) > 0.03) {
      video.currentTime = targetTime;
    }
  }, [progress, duration]);

  // Smoothly interpolate cinematic camera angle (tilt, pan, dolly zoom) across scroll
  const rotY = Math.sin(progress * Math.PI * 2) * 7.5;
  const rotX = Math.cos(progress * Math.PI * 1.5) * 4.5;
  const scale = 1.04 + Math.sin(progress * Math.PI) * 0.1;
  const panX = Math.sin(progress * Math.PI * 2) * -14;
  const panY = Math.cos(progress * Math.PI) * 8;

  return (
    <section
      ref={containerRef}
      className="relative h-[230vh] border-t border-white/10 bg-[#070709] text-white"
      aria-label="Scroll-driven cinematic hardware assembly showcase"
    >
      <div className="sticky top-16 flex h-[calc(100dvh-4rem)] items-center overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
          {/* Left: Scroll-Scrubbed 1080p Video with Cinematic Camera Angles */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0c0d12] px-5 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#F5C451] uppercase">
                  <Film className="h-3.5 w-3.5" />
                  Cinematic Assembly Sequence · 1080p
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  {activeStage.angleLabel} · {Math.round(progress * 100)}%
                </span>
              </div>

              <div
                className="relative aspect-video w-full overflow-hidden bg-black"
                style={{ perspective: '1200px' }}
              >
                <video
                  ref={videoRef}
                  src="/videos/smartphone-hardware-showcase.mp4"
                  muted
                  playsInline
                  preload="auto"
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                  className="h-full w-full object-cover transition-transform duration-150 ease-out will-change-transform"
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
                  className="h-full bg-[#E30613] transition-all duration-100"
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
              Scroll Through Our 5G Architecture<span className="text-[#E30613]">.</span>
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
