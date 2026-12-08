import { ArrowSquareOut, InstagramLogo } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import outletsData from '../data/outlets.json';

const GALLERY_ITEMS = [
  {
    src: '/images/ekara-drink.jpg',
    alt: 'Es Kopi Susu Golden Eagle dan roti bakar khas Ekara Coffee & Eatery',
    title: 'Iced Golden Eagle & Roti Bakar',
    subtitle: 'Menu Signature Ekara · Foto Resmi',
    spanClass: 'lg:col-span-7',
  },
  {
    src: '/images/hogwarts-library.jpg',
    alt: 'Lorong rak buku kayu gelap dan cermin klasik ala Hogwarts',
    title: 'Dark Academia Corridor',
    subtitle: 'Inspirasi Suasana Bukit Jarian',
    spanClass: 'lg:col-span-5',
  },
  {
    src: '/images/study-corner.jpg',
    alt: 'Ruang baca tenang dengan meja kayu klasik dan lampu gantung',
    title: 'Quiet WFC & Study Room',
    subtitle: 'Suasana Gunung Kencana & Panaitan',
    spanClass: 'lg:col-span-5',
  },
  {
    src: '/images/night-cafe.jpg',
    alt: 'Tampilan kafe dua lantai dengan pencahayaan hangat di malam hari',
    title: 'Warm Late-Night Sanctuary',
    subtitle: 'Buka Hingga 02.00 WIB',
    spanClass: 'lg:col-span-7',
  },
];

export function GallerySection() {
  return (
    <section id="gallery" className="bg-[#211B18] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] text-[#C89B54] uppercase">
              Ambience &amp; Momen
            </p>
            <h2 className="font-serif-display mt-2 pb-1 text-4xl font-normal text-[#F4EFE6] sm:text-5xl">
              Suasana Ruang <span className="italic text-[#C89B54]">Ekara</span>
            </h2>
          </div>

          <a
            href={outletsData.brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-[#C89B54]/60 bg-transparent px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#F4EFE6] uppercase transition-colors hover:border-[#C89B54] hover:bg-[#161210]"
          >
            <InstagramLogo size={18} className="text-[#C89B54]" aria-hidden="true" />
            <span>{outletsData.brand.instagramHandle}</span>
            <ArrowSquareOut size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`group overflow-hidden rounded-xl border border-[#3A2F29] bg-[#161210] ${item.spanClass}`}
            >
              <div className="overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-80"
                />
              </div>
              <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
                <span className="font-serif-display text-2xl font-normal text-[#F4EFE6] transition-colors group-hover:text-[#C89B54]">
                  {item.title}
                </span>
                <span className="text-xs text-[#B8ACA0]">{item.subtitle}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
