import { useState } from 'react';
import {
  Activity,
  Award,
  BatteryCharging,
  Cpu,
  HeartPulse,
  ShieldCheck,
  Smartphone,
  Sun,
  Zap,
} from 'lucide-react';
import { DEFAULT_ISMARTU_DATA } from '../data/ismartuData';

const PARTNER_LOGOS = [
  { name: 'Ai+', logo: '/ismartu-images/image36.png', accent: '#E30613', badge: 'SMARTPHONE' },
  { name: 'TCL', logo: '/ismartu-images/image37.png', accent: '#E30613', badge: 'DISPLAYS' },
  { name: 'NOTHING', logo: '/ismartu-images/image38.png', accent: '#F5C451', badge: 'TECH' },
  { name: 'acer', logo: '/ismartu-images/image39.png', accent: '#84cc16', badge: 'COMPUTING' },
  { name: 'airtel', logo: '/ismartu-images/image40.png', accent: '#ef4444', badge: 'TELECOM' },
  { name: 'NOKIA', logo: '/ismartu-images/image41.png', accent: '#3b82f6', badge: 'GLOBAL' },
  { name: 'COSONIC · beyerdynamic', logo: '/ismartu-images/image42.png', accent: '#a855f7', badge: 'AUDIO' },
  { name: 'realme', logo: '/ismartu-images/image43.png', accent: '#eab308', badge: '5G MOBILE' },
  { name: 'INDKAL', logo: '/ismartu-images/image44.png', accent: '#6366f1', badge: 'ELECTRONICS' },
  { name: 'NEXGO', logo: '/ismartu-images/image45.png', accent: '#0ea5e9', badge: 'FINTECH POS' },
  { name: 'itel', logo: '/ismartu-images/image46.png', accent: '#ef4444', badge: 'DEVICES' },
  { name: 'Infinix', logo: '/ismartu-images/image47.png', accent: '#22c55e', badge: 'SMARTPHONE' },
  { name: 'TECNO', logo: '/ismartu-images/image48.png', accent: '#38bdf8', badge: 'MOBILE' },
  { name: 'PhonePe', logo: '/ismartu-images/image49.png', accent: '#8b5cf6', badge: 'PAYMENTS POS' },
  { name: 'Fibocom', logo: '/ismartu-images/image50.png', accent: '#06b6d4', badge: '5G MODULES' },
  { name: 'TINNO', logo: '/ismartu-images/image51.png', accent: '#10b981', badge: 'ODM' },
  { name: 'wobble', logo: '/ismartu-images/image52.png', accent: '#f97316', badge: 'CONSUMER' },
  { name: 'JIUZHOU', logo: '/ismartu-images/image53.png', accent: '#f43f5e', badge: 'SET-TOP BOX' },
];

const MANUFACTURED_GALLERY = [
  { title: 'Nova 2 · 5G Smartphone', image: '/ismartu-images/image54.png' },
  { title: 'Dual-Tone Flagship 5G', image: '/ismartu-images/image55.png' },
  { title: 'Slim 5G Handset', image: '/ismartu-images/image56.png' },
  { title: 'POVA Curve 5G', image: '/ismartu-images/image57.png' },
  { title: 'GT50 Pro Gaming 5G', image: '/ismartu-images/image58.png' },
  { title: 'Ezurio 5G / PCBA Module', image: '/ismartu-images/image59.png' },
  { title: 'Designer 5G Smartphone', image: '/ismartu-images/image60.png' },
  { title: 'Circle 1 Compact Phone', image: '/ismartu-images/image61.jpeg' },
  { title: 'Foldable Flip Smartphone', image: '/ismartu-images/image62.png' },
  { title: 'PhonePe POS Terminal', image: '/ismartu-images/image63.png' },
  { title: 'Smartwatch Wearable', image: '/ismartu-images/image64.png' },
  { title: 'PHANTOM V Fold2 5G', image: '/ismartu-images/image65.png' },
  { title: '4K Android Set-Top Box', image: '/ismartu-images/image66.png' },
];

const SUPPORT_MEDIA = [
  { title: 'Roof Photovoltaic Solar', image: '/ismartu-images/image27.jpeg', tag: 'ESG' },
  { title: 'Wastewater Treatment', image: '/ismartu-images/image29.jpeg', tag: 'ESG' },
  { title: 'On-Site Medical Clinic', image: '/ismartu-images/image28.png', tag: 'CARE' },
  { title: '24/7 Emergency Ambulance', image: '/ismartu-images/image30.png', tag: 'CARE' },
  { title: '10 × UPS (3000 KVA)', image: '/ismartu-images/image32.png', tag: 'POWER' },
  { title: '6 × Genset (4950 KVA)', image: '/ismartu-images/image33.png', tag: 'POWER' },
  { title: 'Temp & Humidity Control', image: '/ismartu-images/image34.png', tag: 'CLIMATE' },
  { title: 'Nitrogen Generation', image: '/ismartu-images/image35.png', tag: 'SMT' },
];

function Partner3DCard({ partner }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 20,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div style={{ perspective: '850px' }} className="h-full">
      <div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group relative flex h-28 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#17181f] to-[#0b0c10] px-3 py-3 text-center shadow-[0_14px_30px_-10px_rgba(0,0,0,0.75)] transition-[transform,border-color,box-shadow] duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(10px)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          borderColor: tilt.active ? partner.accent : 'rgba(255,255,255,0.12)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.18), transparent 58%)`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute top-0 right-4 left-4 h-[2px] rounded-full opacity-70 transition-opacity group-hover:opacity-100"
          style={{ backgroundColor: partner.accent }}
        />

        <div
          className="relative flex h-12 w-full items-center justify-center rounded-lg bg-white/95 px-2.5 py-1.5 shadow-sm"
          style={{ transform: 'translateZ(20px)' }}
        >
          <img
            src={partner.logo}
            alt={partner.name}
            className="max-h-9 w-auto max-w-full object-contain"
          />
        </div>

        <div
          className="relative mt-2 font-mono text-[9px] font-semibold tracking-widest uppercase"
          style={{ color: partner.accent, transform: 'translateZ(12px)' }}
        >
          {partner.badge}
        </div>
      </div>
    </div>
  );
}

export default function PartnersAndQualityBand() {
  const { sapMomMetrics, qualityKpis, certificationRoadmap, operationsSupport } =
    DEFAULT_ISMARTU_DATA;

  return (
    <section className="border-t border-white/10 bg-[#070709] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {/* 18 Partner Brands — Interactive 3D Logo Cards */}
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
            <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
            Our Partners (18+ Global &amp; Domestic Brands)
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Trusted Across Smartphones, Telecom &amp; Consumer Electronics
            <span className="text-[#E30613]">.</span>
          </h2>
          <p className="mt-1.5 text-xs text-neutral-400">
            Hover over any partner card for 3D depth &amp; specular lighting.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
            {PARTNER_LOGOS.map((partner) => (
              <Partner3DCard key={partner.name} partner={partner} />
            ))}
          </div>
        </div>

        {/* Real Manufactured Products Showcase (13 Devices) */}
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
            <Smartphone className="h-3.5 w-3.5" />
            Manufactured in Noida
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Flagship Devices &amp; Hardware Built at ISMARTU<span className="text-[#E30613]">.</span>
          </h3>
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
            {MANUFACTURED_GALLERY.map((item) => (
              <div
                key={item.title}
                className="group flex flex-col items-center justify-between rounded-2xl border border-white/10 bg-[#0e0f14] p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C451]/60"
              >
                <div className="flex h-24 w-full items-center justify-center rounded-xl bg-white p-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2.5 text-[11px] font-semibold text-neutral-200 group-hover:text-[#F5C451]">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SAP + MOM & 2026-H1 Quality KPIs */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-[#0e0f14] p-6 shadow-xl sm:p-8 lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#F5C451] uppercase">
              <Cpu className="h-4 w-4" />
              SAP + MOM Closed-Loop Control
            </div>
            <h3 className="mt-2 text-xl font-bold text-white">
              Plan · Execute · Feedback Synchronization
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {sapMomMetrics.map((m) => (
                <div
                  key={m.metric}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 transition-transform duration-300 hover:-translate-y-1 hover:border-[#F5C451]/50"
                >
                  <div className="font-mono text-2xl font-bold text-[#F5C451]">{m.value}</div>
                  <div className="mt-1 text-xs font-semibold text-white">{m.metric}</div>
                  <div className="mt-1 text-[11px] text-neutral-400">{m.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0e0f14] p-6 shadow-xl sm:p-8 lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E30613] uppercase">
              <Activity className="h-4 w-4" />
              2026-H1 Quality &amp; Reliability Lab (300 m²+ · 100+ Tests)
            </div>
            <h3 className="mt-2 text-xl font-bold text-white">
              Process &amp; Delivery Quality Performance
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {qualityKpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-3.5 transition-transform duration-300 hover:-translate-y-1 hover:border-[#E30613]/60"
                >
                  <div className="font-mono text-lg font-bold text-white">{kpi.value}</div>
                  <div className="mt-0.5 text-xs font-semibold text-neutral-200">{kpi.label}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-neutral-400">{kpi.target}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Operations Support, ESG Photos & 2027 Certification Roadmap */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-[#0e0f14] p-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#F5C451] uppercase">
              <Zap className="h-4 w-4" />
              24/7 Operations Support &amp; ESG Care
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {operationsSupport.map((op) => (
                <div
                  key={op.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-3.5 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="font-mono text-sm font-bold text-[#F5C451]">{op.value}</div>
                  <div className="text-xs font-semibold text-white">{op.title}</div>
                  <div className="mt-1 text-[11px] text-neutral-400">{op.detail}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {SUPPORT_MEDIA.map((media) => (
                <div
                  key={media.title}
                  className="overflow-hidden rounded-xl border border-white/10 bg-black/40"
                >
                  <img
                    src={media.image}
                    alt={media.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="px-2 py-1.5 text-[10px] font-semibold text-neutral-200">
                    {media.title}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-medium text-emerald-300">
                <Sun className="h-3.5 w-3.5" /> Roof Photovoltaic Solar
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-medium text-sky-300">
                <ShieldCheck className="h-3.5 w-3.5" /> Wastewater Recycling
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 font-medium text-red-300">
                <HeartPulse className="h-3.5 w-3.5" /> On-Site Clinic &amp; 24/7 Ambulance
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-medium text-amber-300">
                <BatteryCharging className="h-3.5 w-3.5" /> Isolated Battery Safety Zones
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0e0f14] p-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E30613] uppercase">
              <Award className="h-4 w-4" />
              Obtained Certificates &amp; 2027 Roadmap
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                { label: 'ISO 14001', src: '/ismartu-images/image24.png' },
                { label: 'ISO 9001', src: '/ismartu-images/image25.png' },
                { label: 'ESD S20.20', src: '/ismartu-images/image26.png' },
              ].map((cert) => (
                <div
                  key={cert.label}
                  className="overflow-hidden rounded-xl border border-white/15 bg-white p-1.5 text-center"
                >
                  <img
                    src={cert.src}
                    alt={cert.label}
                    className="aspect-[3/4] w-full rounded object-cover"
                  />
                  <div className="mt-1 font-mono text-[10px] font-bold text-[#0A0A0B]">
                    {cert.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2.5">
              {certificationRoadmap.map((c) => (
                <div
                  key={c.code}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition-transform duration-300 hover:-translate-y-0.5 hover:border-[#F5C451]/40"
                >
                  <div>
                    <div className="font-mono text-xs font-bold text-white">{c.code}</div>
                    <div className="text-xs text-neutral-400">{c.title}</div>
                  </div>
                  <span className="shrink-0 rounded-md bg-[#F5C451]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#F5C451]">
                    {c.etd}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
