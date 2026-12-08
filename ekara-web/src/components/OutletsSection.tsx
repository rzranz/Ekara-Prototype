import { useState } from 'react';
import { ArrowSquareOut, Clock, MapPin, Star } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import outletsData from '../data/outlets.json';
import { isOutletOpenWib, type Outlet } from '../utils/wibTime';

interface OutletsSectionProps {
  onSelectOutletForRsvp: (outletName: string) => void;
}

export function OutletsSection({ onSelectOutletForRsvp }: OutletsSectionProps) {
  const outlets = outletsData.outlets as Outlet[];
  const [activeId, setActiveId] = useState<string>(outlets[0].id);

  const activeOutlet = outlets.find((o) => o.id === activeId) ?? outlets[0];
  const isOpen = isOutletOpenWib(activeOutlet);

  return (
    <section id="outlets" className="bg-[#FAF8F4] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#1A4731] uppercase">
            Empat Cabang Bandung
          </p>
          <h2 className="font-serif-display mt-2 pb-1 text-4xl font-normal text-[#181A18] sm:text-5xl">
            Temukan <span className="italic text-[#8A6220]">Sanctuary</span> Terdekat
          </h2>
          <p className="mt-2 text-sm text-[#524E48] sm:text-base">
            Status buka/tutup diperbarui otomatis mengikuti waktu lokal Bandung (WIB).
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih cabang Ekara Coffee"
          className="mt-10 grid grid-cols-2 gap-2 border-b border-[#E6E0D4] sm:grid-cols-4"
        >
          {outlets.map((outlet) => {
            const selected = outlet.id === activeOutlet.id;
            const outletOpen = isOutletOpenWib(outlet);
            return (
              <button
                key={outlet.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(outlet.id)}
                className="relative flex min-h-[68px] flex-col items-start justify-center px-3 py-3 text-left transition-colors hover:bg-[#FFFFFF]/70"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-serif-display text-xl font-medium transition-colors ${
                      selected ? 'text-[#1A4731]' : 'text-[#181A18]'
                    }`}
                  >
                    {outlet.name}
                  </span>
                  <span
                    className={`text-[11px] font-semibold uppercase ${
                      outletOpen ? 'text-[#1E6B43]' : 'text-[#A8383B]'
                    }`}
                  >
                    {outletOpen ? 'Buka' : 'Tutup'}
                  </span>
                </div>
                <span className="mt-0.5 text-xs text-[#524E48]">{outlet.badge}</span>
                {selected && (
                  <motion.span
                    layoutId="activeOutletLine"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#1A4731]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeOutlet.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          >
            <div className="overflow-hidden rounded-xl border border-[#E6E0D4] bg-[#FFFFFF] shadow-sm lg:col-span-5">
              <img
                src={activeOutlet.image}
                alt={`Suasana cabang Ekara ${activeOutlet.name}`}
                width={800}
                height={600}
                loading="lazy"
                className="h-72 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-80"
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif-display text-3xl font-medium text-[#181A18]">
                    Ekara {activeOutlet.name}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${
                      isOpen
                        ? 'border-[#1E6B43]/40 bg-[#1E6B43]/10 text-[#1E6B43]'
                        : 'border-[#A8383B]/40 bg-[#A8383B]/10 text-[#A8383B]'
                    }`}
                  >
                    <Clock size={14} aria-hidden="true" />
                    <span>{isOpen ? 'Sedang Buka (WIB)' : 'Sedang Tutup (WIB)'}</span>
                  </span>
                </div>

                <p className="mt-4 text-base leading-relaxed text-[#524E48]">
                  {activeOutlet.description}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#E6E0D4] pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <dt className="sr-only">Alamat</dt>
                    <MapPin size={18} className="mt-0.5 shrink-0 text-[#1A4731]" aria-hidden="true" />
                    <dd className="text-[#181A18]">{activeOutlet.address}</dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="sr-only">Jam Operasional</dt>
                    <Clock size={18} className="mt-0.5 shrink-0 text-[#1A4731]" aria-hidden="true" />
                    <dd className="text-[#524E48]">{activeOutlet.hoursLabel}</dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="sr-only">Rating Google Maps</dt>
                    <Star size={18} className="mt-0.5 shrink-0 text-[#8A6220]" aria-hidden="true" />
                    <dd className="text-[#524E48]">{activeOutlet.rating}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeOutlet.vibeTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E6E0D4] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#524E48]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={activeOutlet.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#1A4731] px-6 py-2.5 text-xs font-bold tracking-[0.12em] text-[#FFFFFF] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#133625]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowSquareOut size={16} aria-hidden="true" />
                </a>

                <a
                  href="#reserve"
                  onClick={() => onSelectOutletForRsvp(activeOutlet.name)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#1A4731] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#1A4731] uppercase transition-colors hover:bg-[#1A4731] hover:text-[#FFFFFF]"
                >
                  Reservasi di Cabang Ini
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
