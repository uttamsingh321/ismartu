import Reveal from './Reveal';

const steps = [
  {
    step: '01',
    title: 'Component Sourcing & IQC',
    description:
      'Incoming quality control (IQC) with X-ray component verification, moisture-sensitive handling, and BOM traceability.',
  },
  {
    step: '02',
    title: 'High-Speed SMT & PCBA',
    description:
      'Automated solder paste printing, 3D SPI, high-speed chip mounters, nitrogen reflow, and inline 3D AOI defect screening.',
  },
  {
    step: '03',
    title: 'Assembly & Calibration',
    description:
      'Cleanroom mechanical assembly, ultrasonic welding, firmware flashing, and device-specific RF or acoustic tuning.',
  },
  {
    step: '04',
    title: 'Aging, QA & Dispatch',
    description:
      'Automated burn-in chambers, OQC sampling, retail packaging, and export-ready logistics for global distribution.',
  },
];

export default function ManufacturingProcess() {
  return (
    <section id="process" className="bg-[#0A0A0B] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E30613] uppercase">
            <span
              className="inline-block h-2 w-2 bg-[#E30613]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
            />
            Manufacturing Workflow
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            From Bare PCB to Retail-Ready Box.
          </h2>
          <p className="mt-3 text-base text-neutral-400">
            Every ISMARTU production line follows a tightly audited 4-stage
            quality pipeline with real-time MES traceability.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 90}>
              <div className="card-lift group relative h-full rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 hover:border-[#E30613]/60 hover:bg-neutral-900">
                <span className="font-mono text-sm font-bold text-[#E30613]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
