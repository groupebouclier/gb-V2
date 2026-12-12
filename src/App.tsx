import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import type { PageRoute } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AmbassadeursPage } from './pages/AmbassadeursPage';
import { PresentationsPage } from './pages/PresentationsPage';
import { RessourcesPage } from './pages/RessourcesPage';
import { SeancesPage } from './pages/SeancesPage';
import { JeuxPage } from './pages/JeuxPage';

const VALID_ROUTES: PageRoute[] = [
  'accueil',
  'ambassadeurs',
  'presentations',
  'ressources',
  'seances',
  'jeux',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'accueil';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getInitialRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    const nextHash = `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#09090B] text-zinc-100">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'accueil' && <HomePage onNavigate={handleNavigate} />}
              {currentPage === 'ambassadeurs' && <AmbassadeursPage />}
              {currentPage === 'presentations' && <PresentationsPage />}
              {currentPage === 'ressources' && <RessourcesPage />}
              {currentPage === 'seances' && <SeancesPage />}
              {currentPage === 'jeux' && <JeuxPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
