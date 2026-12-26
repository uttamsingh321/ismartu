import { Target, Compass, Users, HeartHandshake, Globe2 } from 'lucide-react';
import Reveal from './Reveal';

const focusPills = ['Made in India', 'Made for India', 'Export from India'];

const bentoCards = [
  {
    index: '01',
    label: 'Vision',
    icon: Target,
    title: 'Our Vision',
    description:
      'To become the most popular provider of Smart devices and Mobile services for consumers in global emerging markets.',
    span: 'sm:col-span-2',
    featured: true,
  },
  {
    index: '02',
    label: 'Core Value',
    icon: Users,
    title: 'Customer — "User is King"',
    description:
      'Customers are both the starting point and the end point for the Company.',
    span: 'sm:col-span-1',
    featured: false,
  },
  {
    index: '03',
    label: 'Core Value',
    icon: HeartHandshake,
    title: 'Respect — "I care about what you care"',
    description:
      'Respect defines how we treat each other and how we see the difference.',
    span: 'sm:col-span-1',
    featured: false,
  },
  {
    index: '04',
    label: 'Mission',
    icon: Compass,
    title: 'Our Mission',
    description:
      'Advancing to become a leading Electronics Manufacturing Services (EMS) provider in India by uniting local Indian resources with advanced Chinese manufacturing expertise, end-to-end procurement, and international logistics.',
    span: 'sm:col-span-2',
    featured: false,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#F7F8FA] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                <span
                  className="inline-block h-2 w-2 bg-[#E30613]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                />
                Company Profile · Noida, India
              </div>

              <h2 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight text-[#0A0A0B] sm:text-5xl">
                Collaboration.
                <br />
                Innovation.
                <br />
                <span className="text-[#E30613]">Win-win.</span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-neutral-600">
                ISMARTU INDIA Pvt. Ltd., a key player in India&apos;s
                manufacturing sector, leverages eight years of expertise and a
                mature management system to bridge international resources with
                local production. Strategically located in Noida, we provide
                end-to-end solutions including international logistics and local
                procurement.
              </p>

              {/* Glocal Strategy Callout */}
              <div className="mt-6 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E30613]/10 text-[#E30613]">
                    <Globe2 className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#0A0A0B] uppercase">
                    Glocal Strategy · Think Globally, Act Locally
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Integrating local Indian talent and supply chains with
                  world-class manufacturing systems to power domestic scale and
                  global exports.
                </p>
              </div>

              {/* Focus Pills */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {focusPills.map((badge, idx) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-semibold tracking-tight text-[#0A0A0B] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30613]/50 hover:shadow-xs"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#E30613]">
                      0{idx + 1}
                    </span>
                    {badge}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right-Hand Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {bentoCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal
                  key={card.index}
                  delay={idx * 80}
                  className={card.span}
                >
                  <div
                    className={`card-lift group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 ${
                      card.featured
                        ? 'border-[#0A0A0B] bg-[#0A0A0B] text-white shadow-sm hover:border-neutral-700'
                        : 'border-neutral-200/90 bg-white text-[#0A0A0B] shadow-xs hover:border-neutral-300 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold tracking-wider text-[#E30613]">
                            {card.index}
                          </span>
                          <span
                            className={`h-px w-5 transition-all duration-300 group-hover:w-8 ${
                              card.featured ? 'bg-[#E30613]' : 'bg-[#E30613]/70'
                            }`}
                          />
                          <span
                            className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                              card.featured
                                ? 'text-neutral-400'
                                : 'text-neutral-500'
                            }`}
                          >
                            {card.label}
                          </span>
                        </div>

                        <div
                          className={`inline-flex rounded-xl p-2.5 transition-transform duration-300 group-hover:scale-105 ${
                            card.featured
                              ? 'bg-white/10 text-white'
                              : 'bg-neutral-100 text-[#0A0A0B] group-hover:bg-[#E30613]/10 group-hover:text-[#E30613]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <h3
                        className={`mt-5 font-bold tracking-tight ${
                          card.featured
                            ? 'text-xl sm:text-2xl text-white'
                            : 'text-lg text-[#0A0A0B]'
                        }`}
                      >
                        {card.title}
                      </h3>

                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          card.featured
                            ? 'max-w-xl text-neutral-300 sm:text-base'
                            : 'text-neutral-600'
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>

                    <div
                      className={`mt-6 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-14 ${
                        card.featured ? 'bg-[#E30613]' : 'bg-[#E30613]/80'
                      }`}
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
