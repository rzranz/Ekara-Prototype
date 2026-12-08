import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryAndSignatures } from './components/StoryAndSignatures';
import { MenuHighlights } from './components/MenuHighlights';
import { MenuPage } from './components/MenuPage';
import { OutletsSection } from './components/OutletsSection';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { Footer } from './components/Footer';

export function App() {
  const [page, setPage] = useState<'home' | 'menu'>(() =>
    window.location.hash === '#/menu' ? 'menu' : 'home'
  );
  const [preselectedOutlet, setPreselectedOutlet] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      setPage(window.location.hash === '#/menu' ? 'menu' : 'home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (targetPage: 'home' | 'menu', hash?: string) => {
    setPage(targetPage);
    if (targetPage === 'menu') {
      window.location.hash = '#/menu';
      return;
    }

    if (window.location.hash === '#/menu') {
      window.location.hash = hash || '#top';
    }

    requestAnimationFrame(() => {
      if (hash && hash !== '#top') {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="parchment-grain min-h-screen bg-[#FAF8F4] text-[#181A18]">
        <Navbar currentPage={page} onNavigate={handleNavigate} />
        <main id="main-content">
          {page === 'menu' ? (
            <MenuPage onBackHome={() => handleNavigate('home', '#top')} />
          ) : (
            <>
              <Hero onOpenMenuPage={() => handleNavigate('menu')} />
              <StoryAndSignatures />
              <MenuHighlights onOpenMenuPage={() => handleNavigate('menu')} />
              <OutletsSection onSelectOutletForRsvp={setPreselectedOutlet} />
              <GallerySection />
              <RsvpSection preselectedOutlet={preselectedOutlet} />
            </>
          )}
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

export default App;
