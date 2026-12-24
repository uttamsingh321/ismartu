export default function Footer({ onNavigateCareers, onNavigateHome }) {
  const handleSection = (e, href) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  return (
    <footer className="border-t border-neutral-200 bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <img
            src="/ismartu-logo.png"
            alt="ISMARTU"
            className="h-6 w-auto self-start object-contain"
          />
          <p className="text-xs text-neutral-500">
            Precision EMS Manufacturing — Smartphones, Earbuds, Speakers &amp; Smart TVs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-neutral-600">
          <a href="#about" onClick={(e) => handleSection(e, '#about')} className="hover:text-[#0A0A0B]">
            About
          </a>
          <a href="#journey" onClick={(e) => handleSection(e, '#journey')} className="hover:text-[#0A0A0B]">
            Journey
          </a>
          <a href="#products" onClick={(e) => handleSection(e, '#products')} className="hover:text-[#0A0A0B]">
            Products
          </a>
          <a href="#process" onClick={(e) => handleSection(e, '#process')} className="hover:text-[#0A0A0B]">
            Process
          </a>
          <a href="#policies" onClick={(e) => handleSection(e, '#policies')} className="hover:text-[#0A0A0B]">
            Policies
          </a>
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
          <a href="#contact" onClick={(e) => handleSection(e, '#contact')} className="hover:text-[#0A0A0B]">
            Contact
          </a>
          <span className="text-neutral-400">
            © 2026 ISMARTU INDIA Private Limited. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
