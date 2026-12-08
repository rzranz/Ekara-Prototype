import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Outlets', href: '#outlets' },
  { label: 'Gallery', href: '#gallery' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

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
    <header className="sticky top-0 z-30 border-b border-[#3A2F29] bg-[#161210]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#C89B54] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#161210]"
      >
        Lewati ke konten utama
      </a>

      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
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
          <span className="flex items-baseline gap-2.5">
            <span className="font-serif-display text-2xl font-bold tracking-wider">EKARA</span>
            <span className="hidden text-xs font-medium tracking-[0.14em] text-[#B8ACA0] uppercase sm:inline">
              Coffee &amp; Eatery
            </span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap py-2 text-sm font-medium text-[#B8ACA0] transition-colors hover:text-[#F4EFE6]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reserve"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg bg-[#C89B54] px-5 py-2.5 text-sm font-bold text-[#161210] transition-all hover:-translate-y-0.5 hover:bg-[#DFB36B] active:scale-[0.98]"
          >
            Reserve a Table
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-[#3A2F29] bg-[#211B18] px-3 text-sm font-medium text-[#F4EFE6] transition-colors hover:border-[#C89B54] md:hidden"
        >
          {mobileOpen ? <X size={20} aria-hidden="true" /> : <List size={20} aria-hidden="true" />}
          <span>Menu</span>
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi mobile"
          className="border-t border-[#3A2F29] bg-[#211B18] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#F4EFE6] transition-colors hover:bg-[#2D2520]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#C89B54] px-4 py-3 text-sm font-bold text-[#161210] transition-colors hover:bg-[#DFB36B]"
              >
                Reserve a Table
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
