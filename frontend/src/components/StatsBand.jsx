import Reveal from './Reveal';

const stats = [
  {
    value: '2017',
    label: 'Manufacturing Setup in India',
    detail: 'First Noida facility & SMT line launch',
  },
  {
    value: '4',
    label: 'India Manufacturing Centers',
    detail: 'High-volume SMT & cleanroom assembly campuses',
  },
  {
    value: '4',
    label: 'R&D Centres',
    detail: 'Product engineering, RF & acoustic testing',
  },
  {
    value: '6',
    label: 'Manufacturing Centers Across',
    detail: 'Integrated Glocal production footprint',
  },
];

export default function StatsBand() {
  return (
    <section className="bg-[#0A0A0B] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 90}>
              <div className="group relative border-l border-neutral-800 pl-6 transition-colors hover:border-[#E30613]/60">
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-0 h-2.5 w-2.5 bg-[#E30613] transition-transform duration-300 group-hover:scale-125"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                />
                <div className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {item.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-neutral-200">
                  {item.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
