import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';

interface NavbarProps {
  currentPage: 'home' | 'menu';
  onNavigate: (page: 'home' | 'menu', hash?: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const solidNav = currentPage === 'menu' || scrolled;

  const handleLinkClick = (page: 'home' | 'menu', hash?: string) => {
    setMobileOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        solidNav
          ? 'border-b border-[#E6E0D4] bg-[#FFFFFF]/95 text-[#181A18] shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#161210]/70 to-transparent text-[#FFFFFF]'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#1A4731] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        Lewati ke konten utama
      </a>

      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', '#top');
          }}
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
          aria-label="Ekara Coffee & Eatery Beranda"
        >
          <img
            src="/ekara-icon.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full border border-[#E6E0D4]"
          />
          <span className="font-serif-display text-2xl font-semibold tracking-[0.14em] uppercase">
            EKARA
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-9 md:absolute md:left-1/2 md:flex md:-translate-x-1/2"
        >
          <a
            href="#story"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', '#story');
            }}
            className={`relative whitespace-nowrap py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
              solidNav ? 'text-[#524E48] after:bg-[#1A4731] hover:text-[#181A18]' : 'text-[#FFFFFF]/90 after:bg-[#DFB36B] hover:text-[#FFFFFF]'
            }`}
          >
            Story
          </a>
          <a
            href="#/menu"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('menu');
            }}
            className={`relative whitespace-nowrap py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors after:absolute after:bottom-1 after:left-0 after:h-[1px] after:transition-all after:duration-300 hover:after:w-full ${
              currentPage === 'menu'
                ? 'font-bold text-[#1A4731] after:w-full after:bg-[#1A4731]'
                : solidNav
                  ? 'text-[#524E48] after:w-0 after:bg-[#1A4731] hover:text-[#181A18]'
                  : 'text-[#FFFFFF]/90 after:w-0 after:bg-[#DFB36B] hover:text-[#FFFFFF]'
            }`}
          >
            Menu
          </a>
          <a
            href="#outlets"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', '#outlets');
            }}
            className={`relative whitespace-nowrap py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
              solidNav ? 'text-[#524E48] after:bg-[#1A4731] hover:text-[#181A18]' : 'text-[#FFFFFF]/90 after:bg-[#DFB36B] hover:text-[#FFFFFF]'
            }`}
          >
            Outlets
          </a>
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', '#gallery');
            }}
            className={`relative whitespace-nowrap py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
              solidNav ? 'text-[#524E48] after:bg-[#1A4731] hover:text-[#181A18]' : 'text-[#FFFFFF]/90 after:bg-[#DFB36B] hover:text-[#FFFFFF]'
            }`}
          >
            Gallery
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#reserve"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', '#reserve');
            }}
            className={`hidden min-h-[44px] items-center whitespace-nowrap rounded-md px-5 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-300 active:scale-[0.98] md:inline-flex ${
              solidNav
                ? 'bg-[#1A4731] text-[#FFFFFF] hover:bg-[#133625]'
                : 'border border-[#FFFFFF]/70 bg-[#161210]/30 text-[#FFFFFF] backdrop-blur-sm hover:bg-[#FFFFFF] hover:text-[#181A18]'
            }`}
          >
            Reserve a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-md border px-3 text-xs font-semibold tracking-wider uppercase transition-colors md:hidden ${
              solidNav
                ? 'border-[#E6E0D4] bg-[#FFFFFF] text-[#181A18]'
                : 'border-[#FFFFFF]/40 bg-[#161210]/50 text-[#FFFFFF]'
            }`}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <List size={18} aria-hidden="true" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Navigasi mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#E6E0D4] bg-[#FFFFFF] px-5 py-4 text-[#181A18] shadow-lg md:hidden"
          >
            <ul className="flex flex-col gap-1">
              <li>
                <a
                  href="#story"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('home', '#story');
                  }}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium tracking-[0.14em] uppercase hover:bg-[#FAF8F4] hover:text-[#1A4731]"
                >
                  Story
                </a>
              </li>
              <li>
                <a
                  href="#/menu"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('menu');
                  }}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium tracking-[0.14em] uppercase hover:bg-[#FAF8F4] hover:text-[#1A4731]"
                >
                  Menu Lengkap
                </a>
              </li>
              <li>
                <a
                  href="#outlets"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('home', '#outlets');
                  }}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium tracking-[0.14em] uppercase hover:bg-[#FAF8F4] hover:text-[#1A4731]"
                >
                  Outlets
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('home', '#gallery');
                  }}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium tracking-[0.14em] uppercase hover:bg-[#FAF8F4] hover:text-[#1A4731]"
                >
                  Gallery
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="#reserve"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('home', '#reserve');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1A4731] px-4 py-3 text-xs font-bold tracking-[0.12em] text-[#FFFFFF] uppercase hover:bg-[#133625]"
                >
                  Reserve a Table
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
