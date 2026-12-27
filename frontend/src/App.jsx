import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBand from './components/StatsBand';
import ManufacturingExcellenceBand from './components/ManufacturingExcellenceBand';
import Campus3DShowcase from './components/Campus3DShowcase';
import GlobalParticleSection from './components/GlobalParticleSection';
import PartnersAndQualityBand from './components/PartnersAndQualityBand';
import QuickJumpDirectory from './components/QuickJumpDirectory';
import AboutSection from './components/AboutSection';
import JourneyAndCertifications from './components/JourneyAndCertifications';
import ProductLines from './components/ProductLines';
import ManufacturingProcess from './components/ManufacturingProcess';
import InnovationHubSection from './components/InnovationHubSection';
import DigitalTransformationPage from './components/DigitalTransformationPage';
import InnovationPillarPage from './components/InnovationPillarPage';
import CustomerPage from './components/CustomerPage';
import ScrollImageSequence from './components/ScrollImageSequence';
import ScrollDriven3DModel from './components/ScrollDriven3DModel';
import ScrollExplodedView from './components/ScrollExplodedView';
import PinnedScrollStory from './components/PinnedScrollStory';
import PoliciesAndCulture from './components/PoliciesAndCulture';
import ContactSection from './components/ContactSection';
import CareerPage from './components/CareerPage';
import HrPortalPage from './components/HrPortalPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import Footer from './components/Footer';
import { DEFAULT_ISMARTU_DATA } from './data/ismartuData';

const SECTION_TO_PAGE = {
  '#about': 'about',
  '#journey': 'about',
  '#products': 'products',
  '#process': 'process',
  '#policies': 'policies',
  '#contact': 'contact',
};

function parseRoute() {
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

  const hashPath = (
    hash.includes('?') ? hash.slice(0, hash.indexOf('?')) : hash
  ).toLowerCase();

  const isPrivacyPolicy =
    pathname.startsWith('/privacy-policy') ||
    hashPath.startsWith('#privacy-policy');

  const isHrPortal =
    !isPrivacyPolicy &&
    (pathname.startsWith('/hr-portal') ||
      hashPath.startsWith('#hr-portal'));

  const isInnovationHub =
    !isPrivacyPolicy &&
    !isHrPortal &&
    (pathname.startsWith('/innovation-hub') ||
      hashPath.startsWith('#innovation-hub'));

  let innovationSlug = '';
  if (isInnovationHub) {
    const rawRest = pathname.startsWith('/innovation-hub')
      ? pathname.slice('/innovation-hub'.length)
      : hashPath.slice('#innovation-hub'.length);
    innovationSlug = rawRest.replace(/^\/+|\/+$/g, '').split('/')[0] || '';
  }

  const isCustomers =
    !isPrivacyPolicy &&
    !isHrPortal &&
    !isInnovationHub &&
    (pathname.startsWith('/customers') ||
      hashPath.startsWith('#customers'));

  let customerSlug = '';
  if (isCustomers) {
    const rawRest = pathname.startsWith('/customers')
      ? pathname.slice('/customers'.length)
      : hashPath.slice('#customers'.length);
    customerSlug = rawRest.replace(/^\/+|\/+$/g, '').split('/')[0] || '';
  }

  const isCareers =
    !isPrivacyPolicy &&
    !isHrPortal &&
    !isInnovationHub &&
    !isCustomers &&
    (pathname.startsWith('/careers') ||
      hashPath.startsWith('#careers') ||
      Boolean(jobId));

  let page = 'home';
  if (!isPrivacyPolicy && !isHrPortal && !isInnovationHub && !isCustomers && !isCareers) {
    if (pathname.startsWith('/about') || hashPath === '#about' || hashPath === '#journey') {
      page = 'about';
    } else if (pathname.startsWith('/products') || hashPath === '#products') {
      page = 'products';
    } else if (pathname.startsWith('/process') || hashPath === '#process') {
      page = 'process';
    } else if (pathname.startsWith('/policies') || hashPath === '#policies') {
      page = 'policies';
    } else if (pathname.startsWith('/contact') || hashPath === '#contact') {
      page = 'contact';
    }
  }

  return {
    page,
    isCareers,
    isHrPortal,
    isPrivacyPolicy,
    isInnovationHub,
    innovationSlug,
    isCustomers,
    customerSlug,
    jobId,
    source,
  };
}

const SUBPAGE_PILLS = [
  { id: 'about', label: 'About & Campuses' },
  { id: 'products', label: 'Products' },
  { id: 'process', label: 'Manufacturing' },
  { id: 'policies', label: 'Policies & Culture' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [companyData, setCompanyData] = useState(DEFAULT_ISMARTU_DATA);
  const [route, setRoute] = useState(parseRoute);

  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(parseRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const navigateToPage = (pageId) => {
    const clean = (pageId || 'home').replace(/^\/+/, '').toLowerCase();
    const targetUrl = clean === 'home' ? '/' : `/${clean}`;
    window.history.pushState({}, '', targetUrl);
    setRoute({
      page: clean,
      isCareers: false,
      isHrPortal: false,
      isPrivacyPolicy: false,
      isInnovationHub: false,
      innovationSlug: '',
      jobId: '',
      source: '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCareers = () => {
    window.history.pushState({}, '', '/careers');
    setRoute({
      page: 'careers',
      isCareers: true,
      isHrPortal: false,
      isPrivacyPolicy: false,
      isInnovationHub: false,
      innovationSlug: '',
      jobId: '',
      source: '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHrPortal = () => {
    window.history.pushState({}, '', '/hr-portal');
    setRoute({
      page: 'hr-portal',
      isCareers: false,
      isHrPortal: true,
      isPrivacyPolicy: false,
      isInnovationHub: false,
      innovationSlug: '',
      jobId: '',
      source: '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPrivacyPolicy = () => {
    window.history.pushState({}, '', '/privacy-policy');
    setRoute({
      page: 'privacy-policy',
      isCareers: false,
      isHrPortal: false,
      isPrivacyPolicy: true,
      isInnovationHub: false,
      innovationSlug: '',
      jobId: '',
      source: '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToInnovation = (slug = '') => {
    const rawSlug = (slug || '').trim().replace(/^\/+|\/+$/g, '').toLowerCase();
    const cleanSlug = rawSlug === 'hub' ? '' : rawSlug;
    const targetPath = cleanSlug ? `/innovation-hub/${cleanSlug}` : '/innovation-hub';
    window.history.pushState({}, '', targetPath);
    setRoute({
      page: 'innovation-hub',
      isCareers: false,
      isHrPortal: false,
      isPrivacyPolicy: false,
      isInnovationHub: true,
      innovationSlug: cleanSlug,
      jobId: '',
      source: '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCustomer = (slug = '') => {
    const cleanSlug = (slug || '').trim().replace(/^\/+|\/+$/g, '').toLowerCase();
    const targetPath = cleanSlug ? `/customers/${cleanSlug}` : '/customers';
    window.history.pushState({}, '', targetPath);
    setRoute({
      page: 'customers',
      isCareers: false,
      isHrPortal: false,
      isPrivacyPolicy: false,
      isInnovationHub: false,
      innovationSlug: '',
      isCustomers: true,
      customerSlug: cleanSlug,
      jobId: '',
      source: '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionHash = '') => {
    if (sectionHash === '#innovation-hub') {
      navigateToInnovation('');
      return;
    }
    const mappedPage = SECTION_TO_PAGE[sectionHash?.toLowerCase()];
    if (mappedPage) {
      navigateToPage(mappedPage);
      return;
    }
    navigateToPage('home');
  };

  const renderPageSwitcherBar = () => (
    <div className="border-b border-neutral-200 bg-neutral-50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigateToPage('home')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 transition-colors hover:text-[#E30613]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          {SUBPAGE_PILLS.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => navigateToPage(pill.id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                route.page === pill.id
                  ? 'bg-[#0A0A0B] text-white'
                  : 'bg-white text-neutral-600 ring-1 ring-neutral-200 hover:text-[#E30613]'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const pageKey = route.isPrivacyPolicy
    ? 'privacy-policy'
    : route.isHrPortal
      ? 'hr-portal'
      : route.isInnovationHub
        ? `innovation-${route.innovationSlug || 'hub'}`
        : route.isCustomers
          ? `customers-${route.customerSlug || 'all'}`
          : route.isCareers
            ? 'careers'
            : route.page;

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-white text-neutral-950">
      <Navbar
        isCareers={route.isCareers}
        isHrPortal={route.isHrPortal}
        isPrivacyPolicy={route.isPrivacyPolicy}
        isInnovation={route.isInnovationHub}
        innovationSlug={route.innovationSlug}
        isCustomers={route.isCustomers}
        customerSlug={route.customerSlug}
        activePage={route.page}
        onNavigateCareers={navigateToCareers}
        onNavigateHrPortal={navigateToHrPortal}
        onNavigateInnovation={navigateToInnovation}
        onNavigateCustomer={navigateToCustomer}
        onNavigateHome={navigateToHome}
      />
      <main key={pageKey} className="animate-page-enter flex-1">
        {route.isPrivacyPolicy ? (
          <PrivacyPolicyPage onBackHome={() => navigateToPage('home')} />
        ) : route.isHrPortal ? (
          <HrPortalPage
            onBackHome={() => navigateToPage('home')}
            onOpenPublicCareers={navigateToCareers}
          />
        ) : route.isInnovationHub ? (
          route.innovationSlug === 'digital-transformation' ? (
            <DigitalTransformationPage
              onBackHome={() => navigateToPage('home')}
              onNavigateInnovation={navigateToInnovation}
              onNavigateContact={() => navigateToPage('contact')}
            />
          ) : (
            <InnovationPillarPage
              slug={route.innovationSlug}
              onBackHome={() => navigateToPage('home')}
              onNavigateInnovation={navigateToInnovation}
              onNavigateContact={() => navigateToPage('contact')}
            />
          )
        ) : route.isCustomers ? (
          <CustomerPage
            slug={route.customerSlug}
            onBackHome={() => navigateToPage('home')}
            onNavigateCustomer={navigateToCustomer}
            onNavigateContact={() => navigateToPage('contact')}
          />
        ) : route.isCareers ? (
          <CareerPage
            initialJobId={route.jobId}
            initialSource={route.source}
            onBackHome={() => navigateToPage('home')}
          />
        ) : route.page === 'about' ? (
          <>
            {renderPageSwitcherBar()}
            <AboutSection />
            <Campus3DShowcase onNavigatePage={navigateToPage} />
            <JourneyAndCertifications
              journey={companyData.journey}
              certifications={companyData.certifications}
            />
          </>
        ) : route.page === 'products' ? (
          <>
            {renderPageSwitcherBar()}
            <ProductLines />
            <ScrollExplodedView />
          </>
        ) : route.page === 'process' ? (
          <>
            {renderPageSwitcherBar()}
            <ManufacturingProcess />
            <ScrollImageSequence />
            <PartnersAndQualityBand />
            <Campus3DShowcase onNavigatePage={navigateToPage} />
          </>
        ) : route.page === 'policies' ? (
          <>
            {renderPageSwitcherBar()}
            <PoliciesAndCulture policies={companyData.policies} />
          </>
        ) : route.page === 'contact' ? (
          <>
            {renderPageSwitcherBar()}
            <ContactSection />
          </>
        ) : (
          <>
            <Hero
              onNavigatePage={navigateToPage}
              onNavigateInnovation={navigateToInnovation}
              onNavigateCareers={navigateToCareers}
            />
            <StatsBand />
            <ManufacturingExcellenceBand
              onNavigatePage={navigateToPage}
              onNavigateInnovation={navigateToInnovation}
            />
            <ScrollDriven3DModel />
            <PinnedScrollStory onNavigateInnovation={navigateToInnovation} />
            <Campus3DShowcase onNavigatePage={navigateToPage} />
            <GlobalParticleSection
              onNavigateInnovation={navigateToInnovation}
              onNavigatePage={navigateToPage}
            />
            <PartnersAndQualityBand />
            <QuickJumpDirectory
              onNavigatePage={navigateToPage}
              onNavigateInnovation={navigateToInnovation}
              onNavigateCareers={navigateToCareers}
            />
            <InnovationHubSection onNavigateInnovation={navigateToInnovation} />
          </>
        )}
      </main>
      <Footer
        onNavigateCareers={navigateToCareers}
        onNavigateHrPortal={navigateToHrPortal}
        onNavigatePrivacyPolicy={navigateToPrivacyPolicy}
        onNavigateInnovation={navigateToInnovation}
        onNavigateHome={navigateToHome}
      />
    </div>
  );
}
