import { Target, HeartHandshake, Users, Globe2 } from 'lucide-react';
import Reveal from './Reveal';

const pillars = [
  {
    icon: Target,
    title: 'Our Vision',
    description:
      'To become the most popular provider of Smart devices and Mobile services for consumers in global emerging markets.',
  },
  {
    icon: Users,
    title: 'Core Value: Customer — "User is King"',
    description:
      'Customers are both the starting point and the end point for the Company.',
  },
  {
    icon: HeartHandshake,
    title: 'Core Value: Respect — "I care about what you care"',
    description:
      'Respect defines how we treat each other and how we see the difference.',
  },
  {
    icon: Globe2,
    title: 'Glocal Strategy — Think Globally, Act Locally',
    description:
      'Prime focus on Made in India, Made for India, and Export from India — uniting local Indian resources with advanced manufacturing.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#F7F8FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
              <span
                className="inline-block h-2 w-2 bg-[#E30613]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
              />
              Company Profile · Noida, India
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-4xl">
              Collaboration. Innovation. Win-win.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              ISMARTU INDIA Pvt. Ltd., a key player in India&apos;s manufacturing
              sector, leverages eight years of expertise and a mature management
              system to bridge international resources with local production.
              Strategically located in Noida, we provide end-to-end solutions
              including international logistics and local procurement.
            </p>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Based on its strategic integration of local Indian resources and
              advanced Chinese manufacturing expertise, ISMARTU INDIA Pvt. Ltd.
              is advancing its mission to become a leading Electronics
              Manufacturing Services (EMS) provider in India.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Made in India', 'Made for India', 'Export from India'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-neutral-300 bg-white px-3.5 py-1 text-xs font-semibold text-[#0A0A0B]"
                  >
                    {badge}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 80}>
                  <div className="card-lift h-full rounded-xl border border-neutral-200/90 bg-white p-6 shadow-xs hover:border-neutral-300 hover:shadow-md">
                    <div className="inline-flex rounded-lg bg-neutral-100 p-2.5 text-[#0A0A0B] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0A0A0B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {pillar.description}
                    </p>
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
