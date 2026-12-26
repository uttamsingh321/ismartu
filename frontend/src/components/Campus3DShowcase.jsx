import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Building2,
  Eye,
  Layers,
  Pause,
  Play,
  Users,
} from 'lucide-react';

const BUILDINGS = [
  {
    id: 'd198',
    code: 'D-198',
    name: 'Campus 01 · Sector 63',
    year: '2017',
    focus: 'Flagship SMT & Smartphone Assembly',
    floors: '4 Floors · ESD S20.20 Cleanroom',
    lines: '14 High-Speed SMT + Final Assembly Lines',
    exteriorImage: '/ismartu-images/image18.png',
    interiorImage: '/ismartu-images/image15.jpeg',
    interiorCaption: 'Live SMT Cleanroom · Engineers & FUJI Lines',
  },
  {
    id: 'd197',
    code: 'D-197',
    name: 'Campus 02 · Sector 63',
    year: '2019',
    focus: 'TWS Earbuds & Wearable Audio',
    floors: '3 Floors · Acoustic Test Chambers',
    lines: '10 Automated Audio & Battery Lines',
    exteriorImage: '/ismartu-images/image19.png',
    interiorImage: '/ismartu-images/image16.jpeg',
    interiorCaption: 'High-Volume Assembly Line · Noida Workforce',
  },
  {
    id: 'd199',
    code: 'D-199',
    name: 'Campus 03 · Sector 63',
    year: '2020',
    focus: 'Smart Speakers & Multi-Line PCBA',
    floors: '4 Floors · 3D AOI & SPI Inspection',
    lines: '12 PCBA & Speaker Integration Lines',
    exteriorImage: '/ismartu-images/image17.png',
    interiorImage: '/ismartu-images/image31.png',
    interiorCaption: 'Automated PCBA & Optical Inspection',
  },
  {
    id: 'c39',
    code: 'C-39',
    name: 'Campus 04 · Phase II',
    year: '2024',
    focus: '5G Smartphones, RF Lab & Smart Warehouse',
    floors: '5 Floors · 25,000 m² Production Campus',
    lines: '1.2M 5G Smartphones / Month Capacity',
    exteriorImage: '/ismartu-images/image1.png',
    interiorImage: '/ismartu-images/image4.png',
    interiorCaption: 'ISMARTU C-39 Illuminated Flagship Campus',
  },
];

export default function Campus3DShowcase({ onNavigatePage }) {
  const [selectedId, setSelectedId] = useState('c39');
  const [viewMode, setViewMode] = useState('exterior');
  const [autoTour, setAutoTour] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const selected = BUILDINGS.find((b) => b.id === selectedId) || BUILDINGS[3];

  useEffect(() => {
    if (!autoTour) return undefined;
    const timer = window.setInterval(() => {
      setViewMode((prev) => (prev === 'exterior' ? 'interior' : 'exterior'));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoTour, selectedId]);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 8 });
  };

  return (
    <section className="border-y border-neutral-800 bg-[#0A0A0B] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
              <Box className="h-3.5 w-3.5" />
              Real Noida Campuses &amp; Live Factory Floor
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Real-World Campus &amp; Workforce Tour<span className="text-[#E30613]">.</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-400">
              Explore ISMARTU’s actual Noida buildings and 6,000+ engineers &amp; operators on the
              cleanroom SMT and assembly lines.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('exterior')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                viewMode === 'exterior'
                  ? 'bg-[#E30613] text-white'
                  : 'border border-white/15 bg-white/5 text-neutral-300 hover:bg-white/10'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Building Exterior
            </button>
            <button
              type="button"
              onClick={() => setViewMode('interior')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                viewMode === 'interior'
                  ? 'bg-[#E30613] text-white'
                  : 'border border-white/15 bg-white/5 text-neutral-300 hover:bg-white/10'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              Factory Floor &amp; Team
            </button>
            <button
              type="button"
              onClick={() => setAutoTour((t) => !t)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5C451]/40 bg-[#F5C451]/10 px-3 py-1.5 font-mono text-xs font-semibold text-[#F5C451] hover:bg-[#F5C451]/20"
            >
              {autoTour ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Reel
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Play Reel
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* 3D Parallax Real-Photo Cinematic Viewport */}
          <div
            style={{ perspective: '1100px' }}
            className="lg:col-span-7"
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            <div
              className="relative h-[280px] overflow-hidden rounded-3xl border border-white/15 bg-[#090a0e] shadow-2xl transition-transform duration-300 ease-out sm:h-[380px] lg:h-[460px]"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <img
                src={selected.exteriorImage}
                alt={`${selected.code} exterior`}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                  viewMode === 'exterior' ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
                }`}
              />
              <img
                src={selected.interiorImage}
                alt={`${selected.code} factory floor`}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                  viewMode === 'interior' ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
                }`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
              />

              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/65 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#E30613]" />
                {viewMode === 'exterior' ? 'REAL CAMPUS EXTERIOR' : selected.interiorCaption}
              </div>

              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/75 px-4 py-2.5 font-mono text-xs text-neutral-200 backdrop-blur-xs">
                <span>
                  <strong className="text-[#F5C451]">{selected.code}</strong> · {selected.name}
                </span>
                <span className="text-[11px] text-neutral-400">
                  Move cursor for 3D parallax
                </span>
              </div>
            </div>
          </div>

          {/* Right Architectural Spec Panel */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="grid grid-cols-2 gap-2.5">
              {BUILDINGS.map((b) => {
                const active = b.id === selected.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedId(b.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                      active
                        ? 'border-[#F5C451] bg-[#F5C451]/10 text-white'
                        : 'border-white/10 bg-white/5 text-neutral-300 hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold text-[#F5C451]">{b.code}</div>
                    <div className="mt-0.5 text-xs font-semibold">{b.year} Facility</div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#F5C451] uppercase">
                  <Building2 className="h-4 w-4" />
                  {selected.name}
                </span>
                <span className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-xs text-neutral-200">
                  Est. {selected.year}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-white">{selected.focus}</h3>

              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm text-neutral-300">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 shrink-0 text-[#E30613]" />
                  <span>{selected.floors}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Box className="h-4 w-4 shrink-0 text-[#E30613]" />
                  <span>{selected.lines}</span>
                </div>
              </div>

              {onNavigatePage && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigatePage('process')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E30613] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c20510]"
                  >
                    Explore Factory Process
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('about')}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Campus Timeline
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
