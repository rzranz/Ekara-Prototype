import { ArrowSquareOut, InstagramLogo } from '@phosphor-icons/react';
import outletsData from '../data/outlets.json';

const GALLERY_ITEMS = [
  {
    src: '/images/billiard-lounge.svg',
    alt: 'Meja biliar dan sudut santai malam hari di Ekara Coffee',
    title: 'Billiard & Late-Night Lounge',
    subtitle: 'Bukit Jarian · Buka hingga 02.00 WIB',
    spanClass: 'lg:col-span-7',
  },
  {
    src: '/images/signature-coffee.svg',
    alt: 'Racikan signature Iced Golden Eagle dan Iced Flying Lion',
    title: 'Signature Es Kopi Susu',
    subtitle: 'Gula aren, seasalt & butterscotch',
    spanClass: 'lg:col-span-5',
  },
  {
    src: '/images/signature-food.svg',
    alt: 'Sajian hangat Beef Stroganoff dan butter rice',
    title: 'Eatery & Comfort Food',
    subtitle: 'Rice Dish, Warisan Nusantara, Pasta',
    spanClass: 'lg:col-span-5',
  },
  {
    src: '/images/hero-sanctuary.svg',
    alt: 'Sudut arsitektur vintage dark academia Ekara Coffee',
    title: 'Vintage Sanctuary Corner',
    subtitle: 'Interior kayu hangat & spot WFC',
    spanClass: 'lg:col-span-7',
  },
];

export function GallerySection() {
  return (
    <section id="gallery" className="border-b border-[#3A2F29] bg-[#211B18] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-[#C89B54] uppercase">
              Ambience &amp; Momen
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[#F4EFE6] sm:text-4xl">
              Suasana Ruang Ekara
            </h2>
          </div>

          <a
            href={outletsData.brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-[#3A2F29] bg-[#161210] px-4 py-2 text-sm font-semibold text-[#F4EFE6] transition-colors hover:border-[#C89B54] hover:text-[#DFB36B]"
          >
            <InstagramLogo size={18} aria-hidden="true" />
            <span>{outletsData.brand.instagramHandle}</span>
            <ArrowSquareOut size={15} aria-hidden="true" />
          </a>
        </div>

        <p className="mt-3 text-xs text-[#9B8F84]">
          Menampilkan ilustrasi konsep editorial sambil menunggu dokumentasi foto resmi dari tim Ekara.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.title}
              className={`overflow-hidden rounded-xl border border-[#3A2F29] bg-[#161210] ${item.spanClass}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={800}
                height={600}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-72"
              />
              <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[#3A2F29] px-5 py-4">
                <span className="font-serif-display text-lg font-semibold text-[#F4EFE6]">
                  {item.title}
                </span>
                <span className="text-xs text-[#B8ACA0]">{item.subtitle}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
