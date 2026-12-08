import outletsData from '../data/outlets.json';

interface FooterProps {
  onNavigate: (page: 'home' | 'menu', hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E6E0D4] bg-[#FFFFFF] py-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-start">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/ekara-icon.png"
              alt="Logo Ekara Coffee & Eatery"
              width={36}
              height={36}
              loading="lazy"
              className="h-9 w-9 rounded-full border border-[#E6E0D4]"
            />
            <p className="font-serif-display text-2xl font-semibold tracking-wider text-[#181A18]">
              EKARA COFFEE &amp; EATERY
            </p>
          </div>
          <p className="mt-2 text-sm italic text-[#8A6220]">{outletsData.brand.tagline}</p>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-[#524E48]">
            Bukit Jarian · Gunung Kencana · Lodaya (Banteng) · Panaitan, Bandung.
          </p>
        </div>

        <div className="flex flex-wrap gap-10 text-sm">
          <div>
            <p className="font-semibold text-[#181A18]">Navigasi</p>
            <ul className="mt-3 space-y-2 text-[#524E48]">
              <li>
                <a
                  href="#story"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', '#story');
                  }}
                  className="hover:text-[#1A4731]"
                >
                  Story
                </a>
              </li>
              <li>
                <a
                  href="#/menu"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('menu');
                  }}
                  className="hover:text-[#1A4731]"
                >
                  Menu Lengkap
                </a>
              </li>
              <li>
                <a
                  href="#outlets"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', '#outlets');
                  }}
                  className="hover:text-[#1A4731]"
                >
                  Outlets
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', '#gallery');
                  }}
                  className="hover:text-[#1A4731]"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#reserve"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', '#reserve');
                  }}
                  className="hover:text-[#1A4731]"
                >
                  Reserve a Table
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-[#181A18]">Kontak &amp; Sosial</p>
            <ul className="mt-3 space-y-2 text-[#524E48]">
              <li>
                <a
                  href={`https://wa.me/${outletsData.brand.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1A4731]"
                >
                  WhatsApp: {outletsData.brand.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={outletsData.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1A4731]"
                >
                  Instagram: {outletsData.brand.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={outletsData.brand.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1A4731]"
                >
                  linktr.ee/ekaracoffee
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[#E6E0D4] px-5 pt-6 text-xs text-[#524E48] sm:px-8">
        <p>© {new Date().getFullYear()} Ekara Coffee &amp; Eatery Bandung.</p>
      </div>
    </footer>
  );
}
