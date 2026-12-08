import { useMemo, useState } from 'react';
import { MagnifyingGlass, ShoppingBag, X } from '@phosphor-icons/react';
import menuData from '../data/menu.json';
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

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [goFoodOpen, setGoFoodOpen] = useState<boolean>(false);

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
    <section id="menu" className="border-b border-[#3A2F29] bg-[#211B18] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#3A2F29] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-[#C89B54] uppercase">
              Katalog Menu Digital
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[#F4EFE6] sm:text-4xl">
              Kopi, Teh, dan Sajian Dapur Ekara
            </h2>
            <p className="mt-2 max-w-[58ch] text-sm text-[#B8ACA0] sm:text-base">
              Pilih kategori atau cari nama menu favorit Anda. Referensi harga berdasarkan katalog
              Ekara Ekspress! Ciumbuleuit.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setGoFoodOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C89B54] px-5 py-2.5 text-sm font-bold text-[#161210] transition-all hover:-translate-y-0.5 hover:bg-[#DFB36B] active:scale-[0.98]"
          >
            <ShoppingBag size={18} aria-hidden="true" />
            <span>Order via GoFood</span>
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-sm">
            <label
              htmlFor="menu-search"
              className="mb-2 block text-xs font-semibold tracking-wider text-[#B8ACA0] uppercase"
            >
              Cari Menu
            </label>
            <div className="relative">
              <MagnifyingGlass
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#9B8F84]"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Contoh: Golden Eagle, Stroganoff, Matcha..."
                className="min-h-[44px] w-full rounded-lg border border-[#3A2F29] bg-[#161210] py-2.5 pr-10 pl-10 text-sm text-[#F4EFE6] placeholder:text-[#9B8F84] focus:border-[#C89B54] focus:outline-none"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian menu"
                  className="absolute top-1/2 right-1 inline-flex min-h-[40px] min-w-[40px] -translate-y-1/2 items-center justify-center text-[#B8ACA0] hover:text-[#F4EFE6]"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter kategori menu"
            className="flex flex-wrap gap-2"
          >
            {menuData.categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'border-[#C89B54] bg-[#C89B54] text-[#161210]'
                      : 'border-[#3A2F29] bg-[#161210] text-[#B8ACA0] hover:border-[#C89B54] hover:text-[#F4EFE6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-xs font-medium text-[#9B8F84]" aria-live="polite">
          Menampilkan {filteredItems.length} menu
          {selectedCategory !== 'All' ? ` pada kategori ${selectedCategory}` : ''}
          {searchQuery.trim() ? ` untuk "${searchQuery.trim()}"` : ''}
        </p>

        {filteredItems.length === 0 ? (
          <div className="mt-6 rounded-xl border border-[#3A2F29] bg-[#161210] px-6 py-12 text-center">
            <p className="font-serif-display text-2xl font-semibold text-[#F4EFE6]">
              Menu tidak ditemukan
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#B8ACA0]">
              Tidak ada hidangan atau minuman yang cocok dengan pencarian Anda. Coba kata kunci
              lain atau tampilkan semua kategori.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#C89B54] px-5 py-2.5 text-sm font-semibold text-[#C89B54] transition-colors hover:bg-[#2D2520]"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <li
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#3A2F29] bg-[#161210] p-5 transition-colors hover:border-[#C89B54]/70 hover:bg-[#2D2520]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif-display text-xl font-semibold text-[#F4EFE6]">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-xs font-medium text-[#9B8F84]">
                      {item.category}
                    </span>
                  </div>

                  {item.badges.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.badges.map((badge) => (
                        <span
                          key={badge}
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold tracking-wide ${
                            badge === 'Best Seller'
                              ? 'bg-[#C89B54]/20 text-[#DFB36B]'
                              : badge === 'Signature'
                                ? 'bg-[#8C4A32]/35 text-[#F4EFE6]'
                                : 'border border-[#3A2F29] text-[#B8ACA0]'
                          }`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#B8ACA0]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#3A2F29] pt-3">
                  <span className="text-base font-bold text-[#C89B54]">
                    {item.priceLabel ?? formatRupiah(item.price)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <GoFoodModal open={goFoodOpen} onClose={() => setGoFoodOpen(false)} />
    </section>
  );
}
