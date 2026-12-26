import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  History,
  Mail,
  Package,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

const DESTINATIONS = [
  {
    id: 'about',
    index: '01',
    title: 'About & Noida Legacy',
    description: 'Glocal strategy, 2017–2024 plant expansion, and ISO/ESD certifications.',
    icon: History,
    action: 'page',
    target: 'about',
    span: 'lg:col-span-4',
  },
  {
    id: 'products',
    index: '02',
    title: 'Product Lines',
    description: 'Smartphones, TWS Earbuds, Smart Speakers, and Smart TVs at scale.',
    icon: Package,
    action: 'page',
    target: 'products',
    span: 'lg:col-span-4',
  },
  {
    id: 'process',
    index: '03',
    title: 'SMT & Manufacturing',
    description: '6-stage high-speed PCBA, 3D AOI, RF/acoustic testing & dispatch.',
    icon: Workflow,
    action: 'page',
    target: 'process',
    span: 'lg:col-span-4',
  },
  {
    id: 'innovation',
    index: '04',
    title: 'Innovation Hub & Digital Transformation',
    description: 'Industry 4.0, AI/MES smart factory, R&D labs, and predictive maintenance.',
    icon: Cpu,
    action: 'innovation',
    target: 'digital-transformation',
    span: 'lg:col-span-6',
    dark: true,
  },
  {
    id: 'policies',
    index: '05',
    title: 'Policies & Culture',
    description: '7S discipline, employee welfare, leave, and workplace standards.',
    icon: ShieldCheck,
    action: 'page',
    target: 'policies',
    span: 'lg:col-span-3',
  },
  {
    id: 'careers',
    index: '06',
    title: 'Careers & Contact',
    description: 'Explore open manufacturing roles or partner with ISMARTU.',
    icon: Briefcase,
    action: 'careers',
    target: '/careers',
    span: 'lg:col-span-3',
  },
];

export default function QuickJumpDirectory({
  onNavigatePage,
  onNavigateInnovation,
  onNavigateCareers,
}) {
  const handleSelect = (item) => {
    if (item.action === 'innovation') {
      onNavigateInnovation?.(item.target);
    } else if (item.action === 'careers') {
      onNavigateCareers?.();
    } else {
      onNavigatePage?.(item.target);
    }
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span className="inline-block h-2 w-2 bg-[#E30613]" aria-hidden="true" />
              Direct Navigation
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A0A0B] sm:text-4xl">
              Jump to Any Section<span className="text-[#E30613]">.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigatePage?.('contact')}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0A0A0B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#E30613] sm:self-auto"
          >
            <Mail className="h-3.5 w-3.5" />
            Partner With Us
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {DESTINATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className={`card-lift group flex flex-col justify-between rounded-2xl border p-6 text-left ${
                  item.span
                } ${
                  item.dark
                    ? 'border-[#0A0A0B] bg-[#0A0A0B] text-white hover:border-[#E30613]'
                    : 'border-neutral-200 bg-neutral-50 text-[#0A0A0B] hover:border-[#E30613] hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#E30613]">
                      {item.index}
                    </span>
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        item.dark
                          ? 'bg-white/10 text-white group-hover:bg-[#E30613]'
                          : 'bg-white text-[#0A0A0B] ring-1 ring-neutral-200 group-hover:bg-[#E30613] group-hover:text-white group-hover:ring-[#E30613]'
                      } transition-colors`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-tight">{item.title}</h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      item.dark ? 'text-neutral-300' : 'text-neutral-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E30613]">
                  Open Page
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
