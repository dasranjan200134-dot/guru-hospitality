import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { AppRoute, ROUTE_TO_HASH, resolveRouteFromLocation } from './types/navigation';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { OurTeamPage } from './pages/OurTeamPage';
import { EmployersPage } from './pages/EmployersPage';
import { EmployeesPage } from './pages/EmployeesPage';
import { CareerPage } from './pages/CareerPage';
import { ProductOfferingsPage } from './pages/ProductOfferingsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage, FaqPage } from './pages/FaqContactPage';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(() =>
    resolveRouteFromLocation(window.location.hash, window.location.pathname)
  );

  useEffect(() => {
    const syncRoute = () => {
      setActiveRoute(resolveRouteFromLocation(window.location.hash, window.location.pathname));
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = (route: AppRoute) => {
    const targetHash = ROUTE_TO_HASH[route];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activeRoute) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'our-team':
        return <OurTeamPage onNavigate={navigate} />;
      case 'employers':
        return <EmployersPage onNavigate={navigate} />;
      case 'employees':
        return <EmployeesPage onNavigate={navigate} />;
      case 'career':
        return <CareerPage onNavigate={navigate} />;
      case 'product-offering':
        return <ProductOfferingsPage onNavigate={navigate} />;
      case 'services':
        return <ServicesPage initialFocus="all" onNavigate={navigate} />;
      case 'flexsourcing':
        return <ServicesPage initialFocus="flexsourcing" onNavigate={navigate} />;
      case 'social-media':
        return <ServicesPage initialFocus="social-media" onNavigate={navigate} />;
      case 'faq':
        return <FaqPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#0F1F38]">
        <Navbar activeRoute={activeRoute} onNavigate={navigate} />

        <main className="flex-1">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
