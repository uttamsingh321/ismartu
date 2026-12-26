import { useState } from 'react';
import {
  Smartphone,
  Headphones,
  Speaker,
  Tv,
  Check,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import productVideos from '../data/productVideos.json';

const products = [
  {
    id: 'mobile',
    name: 'Smartphones & Mobile Devices',
    tag: '4G / 5G HANDSETS',
    icon: Smartphone,
    image: '/ismartu-images/infinix-note-60-ultra.jpg',
    isShowcasePhone: true,
    summary:
      'High-density 5G & 4G smartphones, foldable/flip devices, feature phones, tablets, 01005/POP stacked PCBA, and automated RF calibration.',
    specs: [
      '01005, POP & BGA high-density SMT placement',
      'Foldable, curved display & cleanroom bonding',
      'Multi-band 4G/5G RF, SAR & 5G module testing',
      'Tablets, feature phones & camera calibration',
    ],
    metrics: [
      { label: 'Line Tact Time', value: '12 sec/unit' },
      { label: 'Cleanroom Class', value: 'ISO Class 7' },
    ],
  },
  {
    id: 'buds',
    name: 'TWS Earbuds, Smartwatches & POS',
    tag: 'WEARABLES · AUDIO · POS',
    icon: Headphones,
    image: '/ismartu-images/image64.png',
    video: '/videos/earbuds-wearables.mp4',
    summary:
      'Ultra-compact TWS acoustic assembly, smartwatches, payment POS/soundbox terminals, ultrasonic sealing, and charging integration.',
    specs: [
      'Micro-PCBA & flexible circuit soldering',
      'Anechoic chamber frequency & ANC calibration',
      'IPX4–IPX7 ingress protection sealing',
      'Bluetooth 5.x pairing & battery cycle QC',
    ],
    metrics: [
      { label: 'Acoustic Tolerance', value: '±1.0 dB' },
      { label: 'Seal Verification', value: '100% Inline' },
    ],
  },
  {
    id: 'speakers',
    name: 'Bluetooth & Smart Speakers',
    tag: 'PORTABLE & HOME AUDIO',
    icon: Speaker,
    image: '/ismartu-images/image63.png',
    video: '/videos/smart-speaker.mp4',
    summary:
      'End-to-end driver integration, Class-D amplifier board assembly, acoustic resonance testing, and rugged enclosure finishing.',
    specs: [
      'High-power Class-D amplifier PCBA',
      'THD & bass-reflex acoustic chamber testing',
      'Voice-assistant far-field mic array tuning',
      'Drop, vibration & thermal endurance checks',
    ],
    metrics: [
      { label: 'Output Range', value: '5W – 120W' },
      { label: 'Audio Sweep Test', value: '20Hz – 20kHz' },
    ],
  },
  {
    id: 'tv',
    name: 'Smart TVs & Set-Top Boxes',
    tag: 'LED / QLED / STB',
    icon: Tv,
    image: '/ismartu-images/image66.png',
    video: '/videos/smart-tv.mp4',
    summary:
      'Large-format panel integration, set-top box & mainboard assembly, optical uniformity checks, and 24-hour burn-in aging.',
    specs: [
      '32" to 75"+ panel & backlight module assembly',
      'Mainboard, T-Con & Wi-Fi/BT integration',
      'Colorimetry, white-balance & HDR calibration',
      'Automated high-voltage & thermal aging racks',
    ],
    metrics: [
      { label: 'Panel Sizes', value: '32" – 75"+' },
      { label: 'Burn-In Cycle', value: 'Automated' },
    ],
  },
];

const bentoSpanClasses = {
  mobile: 'lg:col-span-7',
  buds: 'lg:col-span-5',
  speakers: 'lg:col-span-5',
  tv: 'lg:col-span-7',
};

export default function ProductLines() {
  const [activeId, setActiveId] = useState(products[0].id);
  const [reelIndices, setReelIndices] = useState({
    mobile: 0,
    buds: 0,
    speakers: 0,
    tv: 0,
  });

  const stepReel = (id, delta, total) => {
    setReelIndices((prev) => ({
      ...prev,
      [id]: (prev[id] + delta + total) % total,
    }));
  };
  const active = products.find((p) => p.id === activeId) || products[0];
  const ActiveIcon = active.icon;

  return (
    <section id="products" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span
                className="inline-block h-2 w-2 bg-[#E30613]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
              />
              Product Verticals
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-4xl">
              Four Specialized Manufacturing Lines.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              Explore ISMARTU&apos;s dedicated assembly, calibration, and quality
              engineering verticals across consumer electronics.
            </p>
          </div>

          {/* Quick Interactive Vertical Switcher */}
          <div
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-neutral-200 bg-[#F7F8FA] p-1.5"
            role="tablist"
            aria-label="Product verticals"
          >
            {products.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#0A0A0B] text-white shadow-xs'
                      : 'text-neutral-600 hover:bg-white hover:text-[#0A0A0B]'
                  }`}
                >
                  {item.id === 'mobile'
                    ? 'Smartphones'
                    : item.id === 'buds'
                      ? 'TWS Earbuds'
                      : item.id === 'speakers'
                        ? 'Speakers'
                        : 'Smart TVs'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {products.map((item, index) => {
            const Icon = item.icon;
            const isSelected = item.id === activeId;
            const spanClass = bentoSpanClasses[item.id] || 'lg:col-span-6';
            const lineCode = `0${index + 1}`;

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(item.id);
                  }
                }}
                className={`${spanClass} group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-7 transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E30613] focus-visible:ring-offset-2 sm:p-8 ${
                  isSelected
                    ? 'border-[#0A0A0B] bg-[#0A0A0B] text-white shadow-xl shadow-neutral-900/10'
                    : 'border-neutral-200/90 bg-[#F7F8FA] text-[#0A0A0B] hover:-translate-y-1 hover:border-neutral-300 hover:bg-white hover:shadow-lg hover:shadow-neutral-900/5'
                }`}
              >
                {/* Signature Swiss Red Corner Accent */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 right-0 h-9 w-9 bg-[#E30613] transition-opacity duration-300 ${
                    isSelected
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100'
                  }`}
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                />

                <div>
                  {/* Card Top Meta Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                          isSelected
                            ? 'bg-[#E30613] text-white'
                            : 'bg-white text-[#0A0A0B] shadow-xs ring-1 ring-neutral-200/80 group-hover:bg-[#0A0A0B] group-hover:text-white group-hover:ring-[#0A0A0B]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span
                          className={`inline-block font-mono text-[11px] font-semibold tracking-wider uppercase ${
                            isSelected ? 'text-neutral-400' : 'text-[#E30613]'
                          }`}
                        >
                          {item.tag}
                        </span>
                        <h3 className="mt-0.5 text-xl font-bold tracking-tight sm:text-2xl">
                          {item.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1 pr-2">
                      <span
                        className={`font-mono text-xs font-medium ${
                          isSelected ? 'text-neutral-500' : 'text-neutral-400'
                        }`}
                      >
                        /{lineCode}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isSelected
                            ? 'text-[#E30613]'
                            : 'text-neutral-400 group-hover:text-[#0A0A0B]'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Real 10-Video Product Reel */}
                  {(() => {
                    const playlist = productVideos[item.id] || [
                      { src: item.video, model: item.name },
                    ];
                    const reelIdx = (reelIndices[item.id] || 0) % playlist.length;
                    const currentReel = playlist[reelIdx];
                    const currentVideoSrc =
                      typeof currentReel === 'string' ? currentReel : currentReel.src;
                    const currentModel =
                      typeof currentReel === 'string' ? item.name : currentReel.model;

                    return (
                      <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0e0f12] shadow-lg">
                        <video
                          key={currentVideoSrc}
                          src={currentVideoSrc}
                          poster={item.image}
                          autoPlay
                          muted
                          playsInline
                          preload="metadata"
                          onEnded={() => stepReel(item.id, 1, playlist.length)}
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"
                        />

                        {/* Top Bar: Model Name + Live Reel Counter */}
                        <div className="absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C451]/45 bg-black/75 px-3 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-xs">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E30613]" />
                            {currentModel}
                          </span>
                          <span className="rounded-full border border-white/20 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#F5C451] backdrop-blur-xs">
                            REEL {String(reelIdx + 1).padStart(2, '0')} / {playlist.length}
                          </span>
                        </div>

                        {/* Bottom Controls: Prev / 10 Dots / Next */}
                        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            {playlist.map((_, idx) => (
                              <button
                                key={`${item.id}-dot-${idx}`}
                                type="button"
                                aria-label={`Play ${item.name} video ${idx + 1}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setReelIndices((prev) => ({ ...prev, [item.id]: idx }));
                                }}
                                className={`h-1.5 rounded-full transition-all ${
                                  idx === reelIdx
                                    ? 'w-4 bg-[#E30613]'
                                    : 'w-1.5 bg-white/45 hover:bg-white/80'
                                }`}
                              />
                            ))}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label={`Previous ${item.name} video`}
                              onClick={(e) => {
                                e.stopPropagation();
                                stepReel(item.id, -1, playlist.length);
                              }}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-[#E30613]"
                            >
                              <ChevronLeft className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Next ${item.name} video`}
                              onClick={(e) => {
                                e.stopPropagation();
                                stepReel(item.id, 1, playlist.length);
                              }}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-[#E30613]"
                            >
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Summary */}
                  <p
                    className={`mt-5 max-w-2xl text-sm leading-relaxed sm:text-[15px] ${
                      isSelected ? 'text-neutral-300' : 'text-neutral-600'
                    }`}
                  >
                    {item.summary}
                  </p>

                  {/* Crisp Technical Spec Pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.specs.map((spec) => (
                      <span
                        key={spec}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                          isSelected
                            ? 'border-white/12 bg-white/[0.06] text-neutral-200 hover:border-white/25 hover:bg-white/[0.1]'
                            : 'border-neutral-200/90 bg-white text-neutral-700 group-hover:border-neutral-300'
                        }`}
                      >
                        <Check
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected ? 'text-[#E30613]' : 'text-[#E30613]'
                          }`}
                        />
                        <span>{spec}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Metrics Strip */}
                <div
                  className={`mt-8 grid grid-cols-2 gap-3 border-t pt-5 ${
                    isSelected ? 'border-white/10' : 'border-neutral-200/80'
                  }`}
                >
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className={`rounded-2xl px-4 py-3 transition-colors duration-200 ${
                        isSelected
                          ? 'bg-white/[0.05]'
                          : 'bg-white/80 ring-1 ring-neutral-200/60 group-hover:bg-[#F7F8FA]'
                      }`}
                    >
                      <p
                        className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${
                          isSelected ? 'text-neutral-400' : 'text-neutral-500'
                        }`}
                      >
                        {metric.label}
                      </p>
                      <p
                        className={`mt-1 font-display text-lg font-extrabold tracking-tight sm:text-xl ${
                          isSelected ? 'text-white' : 'text-[#0A0A0B]'
                        }`}
                      >
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Line Spotlight Bar */}
        <div
          key={active.id}
          className="animate-tab-panel mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-[#F7F8FA] px-6 py-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0B] text-white">
              <ActiveIcon className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-[#E30613] uppercase">
                Active Vertical · {active.tag}
              </p>
              <p className="text-sm font-semibold text-[#0A0A0B]">
                {active.name}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {active.metrics.map((metric) => (
              <div
                key={metric.label}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs"
              >
                <span className="font-mono text-neutral-500 uppercase">
                  {metric.label}:
                </span>
                <span className="font-display font-bold text-[#0A0A0B]">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
