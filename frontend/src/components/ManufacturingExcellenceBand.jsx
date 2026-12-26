import { ArrowRight, Cpu, Leaf, ShieldCheck, Factory } from 'lucide-react';

const EXCELLENCE_CARDS = [
  {
    id: 'smart-manufacturing',
    title: 'Smart Manufacturing',
    subtitle: 'Industry-leading SMT & automation',
    icon: Factory,
    image: '/ismartu-images/image15.jpeg',
    action: 'page',
    target: 'process',
  },
  {
    id: 'advanced-technology',
    title: 'Advanced Technology',
    subtitle: 'Continuous AI & MES innovation',
    icon: Cpu,
    image: '/ismartu-images/image31.png',
    action: 'innovation',
    target: 'digital-transformation',
  },
  {
    id: 'sustainable-growth',
    title: 'Sustainable Growth',
    subtitle: 'Energy-smart Noida campuses',
    icon: Leaf,
    image: '/ismartu-images/image27.jpeg',
    action: 'page',
    target: 'about',
  },
  {
    id: 'strict-quality',
    title: 'Strict Quality Control',
    subtitle: 'ISO-9001, ESD S20.20 & 7S',
    icon: ShieldCheck,
    image: '/ismartu-images/image16.jpeg',
    action: 'innovation',
    target: 'quality-and-performance',
  },
];

export default function ManufacturingExcellenceBand({ onNavigatePage, onNavigateInnovation }) {
  const handleCardClick = (card) => {
    if (card.action === 'innovation') {
      onNavigateInnovation?.(card.target);
    } else {
      onNavigatePage?.(card.target);
    }
  };

  return (
    <section className="border-b border-white/10 bg-[#050507] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F5C451] uppercase">
              <span>Our Manufacturing Excellence</span>
              <span className="inline-block h-px w-10 bg-[#F5C451]/60" aria-hidden="true" />
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Building Quality, Delivering{' '}
              <span className="bg-gradient-to-r from-[#FFE599] via-[#F5C451] to-[#D4AF37] bg-clip-text text-transparent">
                Trust
              </span>
              <span className="text-[#E30613]">.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              With 4 world-class Noida manufacturing campuses and smart MES production systems, we
              ensure every smartphone, wearable, speaker, and Smart TV meets global quality
              standards.
            </p>
            <button
              type="button"
              onClick={() => onNavigatePage?.('process')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFE599] via-[#F5C451] to-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#050507] transition-transform hover:scale-[1.02]"
            >
              Learn More
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right 4 Visual Image Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {EXCELLENCE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleCardClick(card)}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C451]/60"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F5C451]/15 text-[#F5C451]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <h3 className="text-xs font-bold text-white group-hover:text-[#F5C451]">
                        {card.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-400">
                      {card.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
