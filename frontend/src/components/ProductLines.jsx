import { useState } from 'react';
import { Smartphone, Headphones, Speaker, Tv, Check } from 'lucide-react';

const products = [
  {
    id: 'mobile',
    name: 'Smartphones & Mobile Devices',
    tag: '4G / 5G HANDSETS',
    icon: Smartphone,
    summary:
      'High-density multi-layer PCBA, precision display lamination, camera module alignment, and automated RF calibration.',
    specs: [
      '01005 & BGA high-density SMT placement',
      'Cleanroom optical display & touch bonding',
      'Multi-band 4G/5G RF & SAR shield testing',
      'Automated camera focus & sensor calibration',
    ],
    metrics: [
      { label: 'Line Tact Time', value: '12 sec/unit' },
      { label: 'Cleanroom Class', value: 'ISO Class 7' },
    ],
  },
  {
    id: 'buds',
    name: 'TWS Earbuds & Wearables',
    tag: 'TRUE WIRELESS AUDIO',
    icon: Headphones,
    summary:
      'Ultra-compact acoustic assembly, ANC microphone tuning, precision ultrasonic sealing, and charging case integration.',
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
    name: 'Smart TVs & Displays',
    tag: 'LED / QLED / 4K',
    icon: Tv,
    summary:
      'Large-format panel integration, mainboard & power-supply assembly, optical uniformity checks, and 24-hour burn-in aging.',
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

export default function ProductLines() {
  const [activeId, setActiveId] = useState(products[0].id);
  const active = products.find((p) => p.id === activeId) || products[0];
  const ActiveIcon = active.icon;

  return (
    <section id="products" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
          <p className="mt-3 text-base text-neutral-600">
            Select a device category to inspect ISMARTU&apos;s dedicated assembly,
            calibration, and quality engineering capabilities.
          </p>
        </div>

        {/* Selector Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((item) => {
            const Icon = item.icon;
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`group relative flex flex-col items-start rounded-xl border p-5 text-left transition-all ${
                  isSelected
                    ? 'border-[#0A0A0B] bg-[#0A0A0B] text-white shadow-lg'
                    : 'border-neutral-200 bg-white text-[#0A0A0B] hover:border-neutral-400'
                }`}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 h-7 w-7 bg-[#E30613]"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                  />
                )}
                <div
                  className={`rounded-lg p-2.5 ${
                    isSelected
                      ? 'bg-[#E30613] text-white'
                      : 'bg-neutral-100 text-[#0A0A0B] group-hover:bg-neutral-200'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className={`mt-4 font-mono text-[11px] font-semibold tracking-wider uppercase ${
                    isSelected ? 'text-neutral-400' : 'text-neutral-500'
                  }`}
                >
                  {item.tag}
                </span>
                <span className="mt-1 text-base font-bold">{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Detail Panel */}
        <div
          key={active.id}
          className="animate-tab-panel mt-8 rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-6 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#0A0A0B] p-3 text-white">
                  <ActiveIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                    {active.tag}
                  </p>
                  <h3 className="text-2xl font-bold text-[#0A0A0B]">
                    {active.name}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                {active.summary}
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {active.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-neutral-800"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E30613]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {active.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-neutral-200 bg-white p-5 shadow-xs"
                >
                  <p className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#0A0A0B]">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
