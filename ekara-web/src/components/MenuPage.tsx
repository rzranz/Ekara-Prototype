import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, MagnifyingGlass, ShoppingBag, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import menuData from '../data/menu.json';
import { getMenuPhoto } from '../utils/menuImages';
import { formatRupiah } from '../utils/wibTime';
import { GoFoodModal } from './GoFoodModal';

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  priceLabel?: string;
  description: string;
  badges: string[];
  featured?: boolean;
}

interface MenuPageProps {
  onBackHome: () => void;
}

export function MenuPage({ onBackHome }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [goFoodOpen, setGoFoodOpen] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const items = menuData.items as MenuItem[];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [items, selectedCategory, searchQuery]);

  const handleReset = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section className="min-h-screen bg-[#FAF8F4] pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6E0D4] pb-8 md:flex-row md:items-end">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="mb-4 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#1A4731] uppercase transition-colors hover:text-[#8A6220]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </button>

            <h1 className="font-serif-display pb-1 text-4xl font-normal text-[#181A18] sm:text-6xl">
              Katalog Menu <span className="italic text-[#8A6220]">Ekara</span>
            </h1>
            <p className="mt-2 max-w-[58ch] text-sm text-[#524E48] sm:text-base">
              Seluruh pilihan Es Kopi Susu, Coffee Classics, Non-Coffee, Tea, Rice Dish, Warisan
              Nusantara, Pasta, dan Lite Bites. Referensi harga dari Ekara Ekspress! Ciumbuleuit.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setGoFoodOpen(true)}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1A4731] px-6 py-2.5 text-xs font-bold tracking-[0.12em] text-[#FFFFFF] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#133625]"
          >
            <ShoppingBag size={17} aria-hidden="true" />
            <span>Order via GoFood</span>
          </button>
        </div>

        {/* Search & animated category tabs */}
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-sm">
            <label
              htmlFor="catalog-search"
              className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#524E48] uppercase"
            >
              Cari Menu
            </label>
            <div className="relative">
              <MagnifyingGlass
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#524E48]"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Golden Eagle, Stroganoff, Matcha..."
                className="min-h-[44px] w-full rounded-md border border-[#E6E0D4] bg-[#FFFFFF] py-2.5 pr-10 pl-10 text-sm text-[#181A18] placeholder:text-[#524E48]/70 focus:border-[#1A4731] focus:outline-none"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian menu"
                  className="absolute top-1/2 right-1 inline-flex min-h-[40px] min-w-[40px] -translate-y-1/2 items-center justify-center text-[#524E48] hover:text-[#181A18]"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter kategori menu"
            className="flex flex-wrap gap-1.5"
          >
            {menuData.categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                    isActive ? 'text-[#FFFFFF]' : 'text-[#524E48] hover:text-[#181A18]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalogCategoryPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1A4731]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-xs font-medium text-[#524E48]" aria-live="polite">
          Menampilkan {filteredItems.length} menu
          {selectedCategory !== 'All' ? ` pada kategori ${selectedCategory}` : ''}
          {searchQuery.trim() ? ` untuk "${searchQuery.trim()}"` : ''}
        </p>

        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#E6E0D4] bg-[#FFFFFF] px-6 py-14 text-center">
            <p className="font-serif-display text-3xl font-normal text-[#181A18]">
              Menu tidak ditemukan
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#524E48]">
              Tidak ada hidangan atau minuman yang cocok dengan pencarian Anda. Coba kata kunci
              lain atau tampilkan semua kategori.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#1A4731] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#1A4731] uppercase transition-colors hover:bg-[#1A4731] hover:text-[#FFFFFF]"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        ) : (
          <motion.ul
            layout
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.li
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E6E0D4] bg-[#FFFFFF] transition-shadow hover:shadow-md"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={getMenuPhoto(item.id, item.category)}
                      alt={item.name}
                      width={1000}
                      height={750}
                      loading="lazy"
                      className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {item.badges.length > 0 && (
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {item.badges.map((badge) => (
                          <span
                            key={badge}
                            className={`rounded px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
                              badge === 'Best Seller'
                                ? 'bg-[#1A4731] text-[#FFFFFF]'
                                : badge === 'Signature'
                                  ? 'bg-[#8A6220] text-[#FFFFFF]'
                                  : 'bg-[#FFFFFF]/95 text-[#181A18]'
                            }`}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-serif-display text-2xl font-medium text-[#181A18] transition-colors group-hover:text-[#1A4731]">
                          {item.name}
                        </h2>
                        <span className="shrink-0 text-sm font-bold text-[#8A6220]">
                          {item.priceLabel ?? formatRupiah(item.price)}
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
            </AnimatePresence>
          </motion.ul>
        )}
      </div>

      <GoFoodModal open={goFoodOpen} onClose={() => setGoFoodOpen(false)} />
    </section>
  );
}
