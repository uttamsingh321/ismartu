import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const steps = [
  {
    step: '01',
    code: 'IQC',
    title: 'Component Sourcing & IQC',
    description:
      'Incoming quality control (IQC) with X-ray component verification, moisture-sensitive handling, and BOM traceability.',
  },
  {
    step: '02',
    code: 'SMT',
    title: 'High-Speed SMT & PCBA',
    description:
      'Automated solder paste printing, 3D SPI, high-speed chip mounters, nitrogen reflow, and inline 3D AOI defect screening.',
  },
  {
    step: '03',
    code: 'ASSY',
    title: 'Assembly & Calibration',
    description:
      'Cleanroom mechanical assembly, ultrasonic welding, firmware flashing, and device-specific RF or acoustic tuning.',
  },
  {
    step: '04',
    code: 'FCT',
    title: 'Functional & RF Verification',
    description:
      'Automated multi-point functional testing (FCT), power-draw profiling, and wireless protocol compliance checks.',
  },
  {
    step: '05',
    code: 'MES',
    title: 'MES Serialization & Traceability',
    description:
      'Laser-etched unit serialization linking every PCB, sub-assembly, and test log to real-time MES records.',
  },
  {
    step: '06',
    code: 'OQC',
    title: 'Aging, QA & Dispatch',
    description:
      'Automated burn-in chambers, OQC sampling, retail packaging, and export-ready logistics for global distribution.',
  },
];

export default function ManufacturingProcess({ items = steps }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const activeIndex = hoveredIndex ?? selectedIndex;
  const activeItem = items[activeIndex] ?? items[0];
  const progressPercent =
    items.length > 1 ? (activeIndex / (items.length - 1)) * 100 : 100;

  return (
    <section
      id="process"
      className="border-t border-neutral-800 bg-[#0A0A0B] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Asymmetric Header */}
        <div className="grid gap-8 border-b border-neutral-800 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span
                className="inline-block h-2 w-2 bg-[#E30613]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
              />
              Manufacturing Workflow
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              From Bare PCB to Retail-Ready Box.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
              Every ISMARTU production line follows a tightly audited 6-stage
              SMT-to-Dispatch quality pipeline with real-time MES traceability.
            </p>
          </div>

          {/* Active Stage Telemetry Readout (Light Contrast Block) */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between border border-neutral-800 bg-[#F4F4F2] px-5 py-4 text-[#0A0A0B]">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-widest text-neutral-500 uppercase">
                  Active Pipeline Stage
                </div>
                <div className="mt-1 flex items-center gap-2.5">
                  <span className="font-mono text-sm font-bold text-[#E30613] tabular-nums">
                    {activeItem.step}
                  </span>
                  <span className="h-3 w-px bg-neutral-300" />
                  <span className="text-sm font-bold tracking-tight text-[#0A0A0B]">
                    {activeItem.title}
                  </span>
                </div>
              </div>
              <div className="text-right font-mono text-xs font-semibold text-neutral-600 tabular-nums">
                {activeItem.step} / {String(items.length).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Process Indicator Rail */}
        <div
          className="relative mt-8 mb-10"
          role="tablist"
          aria-label="Manufacturing process stages"
        >
          <div className="hidden h-px w-full bg-neutral-800 sm:block" />
          <div
            className="hidden h-0.5 bg-[#E30613] transition-all duration-300 sm:block"
            style={{ width: `${progressPercent}%`, marginTop: '-1px' }}
          />

          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
            {items.map((item, idx) => {
              const isHighlighted = idx === activeIndex;
              const isPassed = idx <= activeIndex;

              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isHighlighted}
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex(null)}
                  className={`group flex cursor-pointer items-center justify-between border px-3 py-2.5 text-left transition-colors duration-200 ${
                    isHighlighted
                      ? 'border-[#E30613] bg-[#F4F4F2] text-[#0A0A0B]'
                      : isPassed
                        ? 'border-neutral-700 bg-neutral-900 text-white hover:border-neutral-500'
                        : 'border-neutral-800 bg-[#0F0F11] text-neutral-400 hover:border-neutral-700 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2 font-mono text-xs font-bold tabular-nums">
                    <span
                      className={`inline-block h-1.5 w-1.5 transition-colors ${
                        isHighlighted
                          ? 'bg-[#E30613]'
                          : isPassed
                            ? 'bg-white'
                            : 'bg-neutral-600'
                      }`}
                    />
                    {item.step}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${
                      isHighlighted ? 'text-[#E30613]' : 'text-neutral-500'
                    }`}
                  >
                    {item.code ?? `S${item.step}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Swiss Hairline Grid with Dark/Light Contrast Rhythm */}
        <div className="grid grid-cols-1 gap-px border border-neutral-800 bg-neutral-800 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isLightCard = idx % 2 === 1;
            const isHighlighted = idx === activeIndex;

            return (
              <Reveal key={item.step} delay={idx * 65} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex(null)}
                  className={`group relative flex h-full w-full cursor-pointer flex-col justify-between p-7 text-left transition-colors duration-200 focus:outline-none ${
                    isLightCard
                      ? 'bg-[#F4F4F2] text-[#0A0A0B]'
                      : 'bg-[#0F0F11] text-white'
                  } ${
                    isHighlighted
                      ? 'ring-1 ring-inset ring-[#E30613]'
                      : isLightCard
                        ? 'hover:bg-white'
                        : 'hover:bg-[#161619]'
                  }`}
                >
                  {/* Top Swiss Red Active Bar */}
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] transition-opacity duration-200 ${
                      isHighlighted
                        ? 'bg-[#E30613] opacity-100'
                        : 'bg-[#E30613] opacity-0 group-hover:opacity-40'
                    }`}
                  />

                  <div>
                    {/* Step Number & Stage Indicator */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-mono text-2xl font-extrabold tracking-tight tabular-nums transition-colors ${
                            isHighlighted
                              ? 'text-[#E30613]'
                              : isLightCard
                                ? 'text-[#0A0A0B]'
                                : 'text-white'
                          }`}
                        >
                          {item.step}
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold tracking-widest uppercase ${
                            isLightCard ? 'text-neutral-500' : 'text-neutral-500'
                          }`}
                        >
                          / {item.code ?? 'STAGE'}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                          isHighlighted
                            ? 'text-[#E30613]'
                            : isLightCard
                              ? 'text-neutral-500'
                              : 'text-neutral-500'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 ${
                            isHighlighted
                              ? 'bg-[#E30613]'
                              : isLightCard
                                ? 'bg-neutral-400'
                                : 'bg-neutral-600'
                          }`}
                        />
                        {isHighlighted ? 'Selected' : 'Stage'}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3
                      className={`mt-6 text-lg font-bold tracking-tight ${
                        isLightCard ? 'text-[#0A0A0B]' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isLightCard ? 'text-neutral-600' : 'text-neutral-400'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Process Connector */}
                  <div
                    className={`mt-8 flex items-center justify-between border-t pt-4 font-mono text-[11px] uppercase ${
                      isLightCard
                        ? 'border-neutral-300 text-neutral-500'
                        : 'border-neutral-800 text-neutral-500'
                    }`}
                  >
                    <span>
                      {idx < items.length - 1
                        ? `Next → ${items[idx + 1].step} ${items[idx + 1].code ?? ''}`
                        : 'Final Dispatch Ready'}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isHighlighted
                          ? 'translate-x-0.5 text-[#E30613]'
                          : 'group-hover:translate-x-0.5'
                      }`}
                    />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
