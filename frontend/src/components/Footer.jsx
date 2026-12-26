export default function Footer({
  onNavigateCareers,
  onNavigateHrPortal,
  onNavigatePrivacyPolicy,
  onNavigateHome,
  onNavigateInnovation,
}) {
  const handleSection = (e, href) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Column 1: Brand Identity & Noida Footprint */}
          <div className="md:col-span-5">
            <img
              src="/ismartu-logo.png"
              alt="ISMARTU"
              className="h-6 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600">
              Precision EMS &amp; OEM/ODM manufacturing across smartphones, TWS
              earbuds, speakers, and smart TVs from our integrated Noida
              campuses.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-600">
                Sector 63 · D-197 / D-198 / D-199
              </span>
              <span className="rounded border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-600">
                Phase II · C-39
              </span>
            </div>
          </div>

          {/* Column 2: Capabilities & Company */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#0A0A0B] uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleSection(e, '#about')}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#journey"
                  onClick={(e) => handleSection(e, '#journey')}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  Journey
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={(e) => handleSection(e, '#products')}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => handleSection(e, '#process')}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  Process
                </a>
              </li>
              <li>
                <a
                  href="#policies"
                  onClick={(e) => handleSection(e, '#policies')}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  Policies
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Innovation & Talent */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#0A0A0B] uppercase">
              Innovation &amp; Portals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>
                <a
                  href="/innovation-hub"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateInnovation?.('hub');
                  }}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  Innovation Hub
                </a>
              </li>
              <li>
                <a
                  href="/innovation-hub/digital-transformation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateInnovation?.('digital-transformation');
                  }}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  Digital Transformation
                </a>
              </li>
              <li>
                <a
                  href="/careers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateCareers?.();
                  }}
                  className="font-semibold text-[#E30613] hover:underline"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="/hr-portal"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHrPortal?.();
                  }}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  HR Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect & Legal */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#0A0A0B] uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleSection(e, '#contact')}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="mailto:business@ismartu.com"
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  business@ismartu.com
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePrivacyPolicy?.();
                  }}
                  className="transition-colors hover:text-[#0A0A0B]"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Swiss Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <span>
            © 2026 ISMARTU INDIA Private Limited. All rights reserved.
          </span>
          <span className="font-mono text-[11px] text-neutral-400">
            Noida, Uttar Pradesh · India
          </span>
        </div>
      </div>
    </footer>
  );
}
