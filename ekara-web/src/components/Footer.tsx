import outletsData from '../data/outlets.json';

export function Footer() {
  return (
    <footer className="bg-[#161210] py-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-start lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/ekara-icon.png"
              alt="Logo Ekara Coffee & Eatery"
              width={36}
              height={36}
              loading="lazy"
              className="h-9 w-9 rounded-full border border-[#3A2F29]"
            />
            <p className="font-serif-display text-2xl font-bold tracking-wider text-[#F4EFE6]">
              EKARA COFFEE &amp; EATERY
            </p>
          </div>
          <p className="mt-2 text-sm text-[#C89B54]">{outletsData.brand.tagline}</p>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-[#9B8F84]">
            Bukit Jarian · Gunung Kencana · Lodaya (Banteng) · Panaitan, Bandung.
          </p>
        </div>

        <div className="flex flex-wrap gap-10 text-sm">
          <div>
            <p className="font-semibold text-[#F4EFE6]">Navigasi</p>
            <ul className="mt-3 space-y-2 text-[#B8ACA0]">
              <li>
                <a href="#story" className="hover:text-[#DFB36B]">
                  Story
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#DFB36B]">
                  Menu
                </a>
              </li>
              <li>
                <a href="#outlets" className="hover:text-[#DFB36B]">
                  Outlets
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#DFB36B]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-[#DFB36B]">
                  Reserve a Table
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-[#F4EFE6]">Kontak &amp; Sosial</p>
            <ul className="mt-3 space-y-2 text-[#B8ACA0]">
              <li>
                <a
                  href={`https://wa.me/${outletsData.brand.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DFB36B]"
                >
                  WhatsApp: {outletsData.brand.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={outletsData.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DFB36B]"
                >
                  Instagram: {outletsData.brand.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={outletsData.brand.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DFB36B]"
                >
                  linktr.ee/ekaracoffee
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[#3A2F29] px-4 pt-6 text-xs text-[#9B8F84] sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Ekara Coffee &amp; Eatery Bandung.</p>
      </div>
    </footer>
  );
}
