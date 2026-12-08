import { ArrowRight, ShoppingBag } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { useState } from 'react';
import menuData from '../data/menu.json';
import { getMenuPhoto } from '../utils/menuImages';
import { formatRupiah } from '../utils/wibTime';
import { GoFoodModal } from './GoFoodModal';

interface MenuHighlightsProps {
  onOpenMenuPage: () => void;
}

const FLAGSHIP_IDS = [
  'iced-golden-eagle',
  'iced-flying-lion',
  'iced-kumara',
  'beef-stroganoff',
  'chicken-curry-rice',
  'three-kind-fritters',
];

export function MenuHighlights({ onOpenMenuPage }: MenuHighlightsProps) {
  const [goFoodOpen, setGoFoodOpen] = useState(false);

  const flagshipItems = menuData.items.filter((item) => FLAGSHIP_IDS.includes(item.id));

  return (
    <section id="menu" className="bg-[#FFFFFF] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6E0D4] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#1A4731] uppercase">
              Menu Andalan Ekara
            </p>
            <h2 className="font-serif-display mt-2 pb-1 text-4xl font-normal text-[#181A18] sm:text-5xl">
              Pilihan Favorit di <span className="italic text-[#8A6220]">Meja Kami</span>
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm text-[#524E48] sm:text-base">
              Enam sajian yang paling sering dipesan pengunjung. Buka halaman katalog lengkap untuk
              menjelajahi lebih dari 55 pilihan minuman dan makanan.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setGoFoodOpen(true)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#1A4731] bg-transparent px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#1A4731] uppercase transition-colors hover:bg-[#1A4731] hover:text-[#FFFFFF]"
            >
              <ShoppingBag size={17} aria-hidden="true" />
              <span>Order GoFood</span>
            </button>

            <button
              type="button"
              onClick={onOpenMenuPage}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1A4731] px-6 py-2.5 text-xs font-bold tracking-[0.12em] text-[#FFFFFF] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#133625]"
            >
              <span>Lihat Semua Menu</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {flagshipItems.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E6E0D4] bg-[#FAF8F4] transition-shadow hover:shadow-md"
            >
              <div className="relative overflow-hidden">
                <img
                  src={getMenuPhoto(item.id, item.category)}
                  alt={item.name}
                  width={1000}
                  height={750}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {item.badges[0] && (
                  <span className="absolute top-3 left-3 rounded-md bg-[#1A4731] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#FFFFFF] uppercase">
                    {item.badges[0]}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif-display text-2xl font-medium text-[#181A18] transition-colors group-hover:text-[#1A4731]">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-sm font-bold text-[#8A6220]">
                      {formatRupiah(item.price)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#524E48]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#E6E0D4] pt-3 text-[11px] font-medium tracking-wider text-[#524E48] uppercase">
                  {item.category}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onOpenMenuPage}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#1A4731] px-8 py-3 text-xs font-bold tracking-[0.14em] text-[#1A4731] uppercase transition-colors hover:bg-[#1A4731] hover:text-[#FFFFFF]"
          >
            <span>Buka Katalog Lengkap ({menuData.items.length} Menu)</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <GoFoodModal open={goFoodOpen} onClose={() => setGoFoodOpen(false)} />
    </section>
  );
}
