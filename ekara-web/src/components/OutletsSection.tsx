import { useState } from 'react';
import { ArrowSquareOut, Clock, MapPin, Star } from '@phosphor-icons/react';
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
    <section id="outlets" className="border-b border-[#3A2F29] bg-[#161210] py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.15em] text-[#C89B54] uppercase">
            Empat Cabang Bandung
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[#F4EFE6] sm:text-4xl">
            Temukan Sanctuary Terdekat
          </h2>
          <p className="mt-2 text-sm text-[#B8ACA0] sm:text-base">
            Status buka/tutup diperbarui otomatis mengikuti waktu lokal Bandung (WIB).
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih cabang Ekara Coffee"
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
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
                className={`flex min-h-[76px] flex-col items-start justify-between rounded-xl border p-4 text-left transition-colors ${
                  selected
                    ? 'border-[#C89B54] bg-[#211B18]'
                    : 'border-[#3A2F29] bg-[#161210] hover:border-[#C89B54]/60 hover:bg-[#211B18]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-serif-display text-lg font-semibold text-[#F4EFE6]">
                    {outlet.name}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      outletOpen ? 'text-[#6BB37E]' : 'text-[#E58589]'
                    }`}
                  >
                    {outletOpen ? 'Buka' : 'Tutup'}
                  </span>
                </div>
                <span className="mt-1 text-xs text-[#9B8F84]">{outlet.badge}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-xl border border-[#3A2F29] bg-[#211B18] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={activeOutlet.image}
              alt={`Suasana cabang Ekara ${activeOutlet.name}`}
              width={800}
              height={600}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-serif-display text-2xl font-semibold text-[#F4EFE6] sm:text-3xl">
                  Ekara {activeOutlet.name}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${
                    isOpen
                      ? 'border-[#4E8A5E] bg-[#4E8A5E]/15 text-[#6BB37E]'
                      : 'border-[#A84448] bg-[#A84448]/15 text-[#E58589]'
                  }`}
                >
                  <Clock size={14} aria-hidden="true" />
                  <span>{isOpen ? 'Sedang Buka (WIB)' : 'Sedang Tutup (WIB)'}</span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#B8ACA0] sm:text-base">
                {activeOutlet.description}
              </p>

              <dl className="mt-6 space-y-3 border-t border-[#3A2F29] pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <dt className="sr-only">Alamat</dt>
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[#C89B54]" aria-hidden="true" />
                  <dd className="text-[#F4EFE6]">{activeOutlet.address}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <dt className="sr-only">Jam Operasional</dt>
                  <Clock size={18} className="mt-0.5 shrink-0 text-[#C89B54]" aria-hidden="true" />
                  <dd className="text-[#B8ACA0]">{activeOutlet.hoursLabel}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <dt className="sr-only">Rating Google Maps</dt>
                  <Star size={18} className="mt-0.5 shrink-0 text-[#C89B54]" aria-hidden="true" />
                  <dd className="text-[#B8ACA0]">{activeOutlet.rating}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeOutlet.vibeTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#3A2F29] bg-[#161210] px-3 py-1 text-xs font-medium text-[#B8ACA0]"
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
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C89B54] px-5 py-2.5 text-sm font-bold text-[#161210] transition-all hover:-translate-y-0.5 hover:bg-[#DFB36B]"
              >
                <span>Open in Google Maps</span>
                <ArrowSquareOut size={16} aria-hidden="true" />
              </a>

              <a
                href="#reserve"
                onClick={() => onSelectOutletForRsvp(activeOutlet.name)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#C89B54] px-5 py-2.5 text-sm font-semibold text-[#C89B54] transition-colors hover:bg-[#2D2520]"
              >
                Reservasi di Cabang Ini
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
