import { useRef } from 'react';
import { ArrowRight, Pin } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';

const PINNED_CHAPTERS = [
  {
    step: '01',
    eyebrow: 'SURFACE MOUNT TECHNOLOGY',
    title: '14 High-Speed FUJI NXT Lines',
    description:
      'Automated solder paste printing, 3D SPI inspection, and 01005 micro-component placement inside nitrogen-inerted reflow zones.',
    metricValue: '4M+',
    metricLabel: 'Monthly Device Capacity',
    image: '/ismartu-images/image15.jpeg',
  },
  {
    step: '02',
    eyebrow: 'AUTOMATED OPTICAL QA',
    title: '3D AOI & AI Defect Screening',
    description:
      'Every PCBA undergoes inline 3D Automated Optical Inspection and X-Ray solder verification before mechanical assembly.',
    metricValue: '99.5%',
    metricLabel: 'SAP Work-Order Closure',
    image: '/ismartu-images/image31.png',
  },
  {
    step: '03',
    eyebrow: 'RELIABILITY & RF LAB',
    title: '300 m²+ Testing & Calibration',
    description:
      'Over 100 environmental, drop, tumble, thermal shock, and multi-band 5G RF tests validate durability for global markets.',
    metricValue: '100+',
    metricLabel: 'Reliability Tests',
    image: '/ismartu-images/image22.jpeg',
  },
  {
    step: '04',
    eyebrow: 'DIGITAL TRACEABILITY',
    title: 'SAP + MOM Closed-Loop Control',
    description:
      'Unit-level laser serialization connects warehouse kitting, shop-floor execution, and outgoing OQC dispatch in real time.',
    metricValue: '0.3%',
    metricLabel: 'Material Loss Control',
    image: '/ismartu-images/image4.png',
  },
];

export default function PinnedScrollStory({ onNavigateInnovation }) {
  const containerRef = useRef(null);
  const progress = useScrollProgress(containerRef);
  const activeIdx = Math.min(
    PINNED_CHAPTERS.length - 1,
    Math.floor(progress * PINNED_CHAPTERS.length),
  );
  const active = PINNED_CHAPTERS[activeIdx];

  return (
    <section
      ref={containerRef}
      className="relative h-[260vh] border-t border-neutral-200 bg-white text-[#0A0A0B]"
      aria-label="Pinned sticky scroll manufacturing story"
    >
      <div className="sticky top-16 flex h-[calc(100dvh-4rem)] items-center overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
          {/* Left: Pinned Narrative & Chapter Stepper */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <Pin className="h-3.5 w-3.5" />
              Pinned (Sticky) Scroll Story
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0A0B] sm:text-4xl">
              Built for Zero-Defect Scale<span className="text-[#E30613]">.</span>
            </h2>

            {/* Chapter Progress Tabs */}
            <div className="mt-6 space-y-2.5">
              {PINNED_CHAPTERS.map((chap, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <div
                    key={chap.step}
                    className={`rounded-xl border p-3.5 transition-all duration-300 ${
                      isCurrent
                        ? 'border-[#E30613] bg-neutral-50 shadow-sm'
                        : 'border-neutral-200/70 bg-white opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-[#E30613]">
                        {chap.step} · {chap.eyebrow}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#0A0A0B]">
                        {chap.metricValue}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#0A0A0B]">{chap.title}</div>
                    {isCurrent && (
                      <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                        {chap.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {onNavigateInnovation && (
              <button
                type="button"
                onClick={() => onNavigateInnovation('digital-transformation')}
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#E30613] hover:underline"
              >
                Explore Industry 4.0 &amp; Digital Transformation
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Right: Pinned Visual Stage */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-[#0A0A0B] shadow-xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {PINNED_CHAPTERS.map((chap, idx) => (
                  <img
                    key={chap.step}
                    src={chap.image}
                    alt={chap.title}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                      idx === activeIdx ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                  <div>
                    <div className="font-mono text-[11px] font-semibold text-[#F5C451] uppercase">
                      {active.eyebrow}
                    </div>
                    <div className="mt-1 font-display text-xl font-bold">{active.title}</div>
                  </div>
                  <div className="shrink-0 rounded-xl border border-white/15 bg-black/50 px-4 py-2 text-right backdrop-blur-sm">
                    <div className="font-mono text-xl font-bold text-[#F5C451]">
                      {active.metricValue}
                    </div>
                    <div className="text-[10px] text-neutral-300">{active.metricLabel}</div>
                  </div>
                </div>
              </div>

              {/* Overall Sticky Progress Bar */}
              <div className="h-1.5 w-full bg-neutral-800">
                <div
                  className="h-full bg-[#E30613] transition-all duration-150"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
