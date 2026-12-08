import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Outlets', href: '#outlets' },
  { label: 'Gallery', href: '#gallery' },
];

export function Navbar() {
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

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#3A2F29] bg-[#161210]/90 shadow-lg backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#161210]/85 to-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#C89B54] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#161210]"
      >
        Lewati ke konten utama
      </a>

      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 text-[#F4EFE6] transition-colors hover:text-[#DFB36B]"
          aria-label="Ekara Coffee & Eatery Beranda"
        >
          <img
            src="/ekara-icon.png"
            alt=""
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-full border border-[#3A2F29]"
          />
          <span className="font-serif-display text-xl font-bold tracking-[0.14em] uppercase sm:text-2xl">
            EKARA
          </span>
        </a>

        {/* Centered editorial navigation links inspired by cold-n-brew */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-9 md:absolute md:left-1/2 md:flex md:-translate-x-1/2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap py-2 text-xs font-medium tracking-[0.16em] text-[#F4EFE6]/85 uppercase transition-colors after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#C89B54] after:transition-all after:duration-300 hover:text-[#F4EFE6] hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#reserve"
            className="hidden min-h-[44px] items-center whitespace-nowrap rounded-md border border-[#C89B54] px-5 py-2 text-xs font-semibold tracking-[0.12em] text-[#C89B54] uppercase transition-all duration-300 hover:bg-[#C89B54] hover:text-[#161210] active:scale-[0.98] md:inline-flex"
          >
            Reserve a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-md border border-[#3A2F29] bg-[#211B18]/80 px-3 text-xs font-semibold tracking-wider text-[#F4EFE6] uppercase transition-colors hover:border-[#C89B54] md:hidden"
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
            className="overflow-hidden border-t border-[#3A2F29] bg-[#161210]/95 px-5 py-4 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium tracking-[0.14em] text-[#F4EFE6] uppercase transition-colors hover:bg-[#211B18] hover:text-[#C89B54]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#reserve"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C89B54] px-4 py-3 text-xs font-bold tracking-[0.12em] text-[#161210] uppercase transition-colors hover:bg-[#DFB36B]"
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
