import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBand from './components/StatsBand';
import AboutSection from './components/AboutSection';
import JourneyAndCertifications from './components/JourneyAndCertifications';
import ProductLines from './components/ProductLines';
import ManufacturingProcess from './components/ManufacturingProcess';
import PoliciesAndCulture from './components/PoliciesAndCulture';
import ContactSection from './components/ContactSection';
import CareerPage from './components/CareerPage';
import Footer from './components/Footer';
import { DEFAULT_ISMARTU_DATA } from './data/ismartuData';

function parseCareerRoute() {
  const pathname = window.location.pathname.toLowerCase();
  const hash = window.location.hash || '';
  const searchParams = new URLSearchParams(window.location.search);

  let hashQuery = '';
  if (hash.includes('?')) {
    hashQuery = hash.slice(hash.indexOf('?'));
  }
  const hashParams = new URLSearchParams(hashQuery);

  const jobId = searchParams.get('job') || hashParams.get('job') || '';
  const source = searchParams.get('source') || hashParams.get('source') || '';

  const isCareers =
    pathname.startsWith('/careers') ||
    hash.toLowerCase().startsWith('#careers') ||
    Boolean(jobId);

  return { isCareers, jobId, source };
}

export default function App() {
  const [companyData, setCompanyData] = useState(DEFAULT_ISMARTU_DATA);
  const [route, setRoute] = useState(parseCareerRoute);

  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(parseCareerRoute());
    };
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || '';
    fetch(`${apiBase}/api/company`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.policies && data?.journey) {
          setCompanyData(data);
        }
      })
      .catch(() => {
        // Fallback to bundled DEFAULT_ISMARTU_DATA when backend is offline
      });
  }, []);

  const navigateToCareers = () => {
    window.history.pushState({}, '', '/careers');
    setRoute({ isCareers: true, jobId: '', source: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionHash = '') => {
    window.history.pushState({}, '', sectionHash ? `/${sectionHash}` : '/');
    setRoute({ isCareers: false, jobId: '', source: '' });
    if (sectionHash) {
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <Navbar
        isCareers={route.isCareers}
        onNavigateCareers={navigateToCareers}
        onNavigateHome={navigateToHome}
      />
      <main>
        {route.isCareers ? (
          <CareerPage
            initialJobId={route.jobId}
            initialSource={route.source}
            onBackHome={() => navigateToHome('')}
          />
        ) : (
          <>
            <Hero />
            <StatsBand />
            <AboutSection />
            <JourneyAndCertifications
              journey={companyData.journey}
              certifications={companyData.certifications}
            />
            <ProductLines />
            <ManufacturingProcess />
            <PoliciesAndCulture policies={companyData.policies} />
            <ContactSection />
          </>
        )}
      </main>
      <Footer
        onNavigateCareers={navigateToCareers}
        onNavigateHome={navigateToHome}
      />
    </div>
  );
}
