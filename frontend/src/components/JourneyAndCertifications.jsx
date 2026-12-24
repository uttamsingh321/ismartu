import { Award, MapPin, Milestone } from 'lucide-react';
import Reveal from './Reveal';

export default function JourneyAndCertifications({ journey, certifications }) {
  return (
    <section id="journey" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
            <span
              className="inline-block h-2 w-2 bg-[#E30613]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
            />
            Journey in India &amp; Quality
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0B] sm:text-4xl">
            Eight Years of Scaled Manufacturing &amp; Certified Quality.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            From our first SMT line in Noida in 2017 to four manufacturing
            campuses and our 2025 strategic Joint Venture with Dixon.
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {journey.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 90}>
              <div className="card-lift relative flex h-full flex-col rounded-xl border border-neutral-200 bg-[#F7F8FA] p-5 hover:border-[#0A0A0B] hover:bg-white hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-lg font-extrabold text-[#E30613]">
                    {item.year}
                  </span>
                  <Milestone className="h-4 w-4 text-neutral-400" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#0A0A0B]">
                  {item.title}
                </h3>
                <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-neutral-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E30613]" />
                  {item.location}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Certifications */}
        <Reveal delay={120}>
          <div className="mt-14 rounded-2xl bg-[#0A0A0B] p-6 text-white sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
                  Quality Certifications Obtained
                </p>
                <h3 className="mt-1 text-xl font-bold sm:text-2xl">
                  International Compliance &amp; ESD Standards
                </h3>
              </div>
              <span className="text-xs text-neutral-400">
                Together, We Can! · Collaboration. Innovation. Win-win.
              </span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {certifications.map((cert) => (
                <div
                  key={cert.code}
                  className="card-lift rounded-xl border border-neutral-800 bg-neutral-900/70 p-5 hover:border-[#E30613]/60"
                >
                  <div className="flex items-center gap-2.5">
                    <Award className="h-5 w-5 text-[#E30613]" />
                    <span className="font-mono text-sm font-bold text-white">
                      {cert.code}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-neutral-200">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
