import { Clock, MapPin } from '@phosphor-icons/react';
import outletsData from '../data/outlets.json';
import { getWibTime, isOutletOpenWib } from '../utils/wibTime';

export function Hero() {
  const openCount = outletsData.outlets.filter((o) => isOutletOpenWib(o)).length;
  const { formatted } = getWibTime();

  return (
    <section
      id="top"
      className="border-b border-[#3A2F29] bg-[#161210] pt-10 pb-14 md:pt-16 md:pb-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <h1 className="font-serif-display text-4xl leading-[1.1] font-semibold tracking-tight text-[#F4EFE6] sm:text-5xl lg:text-6xl">
            Your Coffee. Your Home.{' '}
            <span className="text-[#C89B54]">Your Sanctuary.</span>
          </h1>

          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#B8ACA0] sm:text-lg">
            Ruang hangat bernuansa vintage di empat sudut Bandung. Kopi aren signature, hidangan
            rumahan, dan meja biliar yang buka hingga pukul 02.00 WIB.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg bg-[#C89B54] px-6 py-3 text-sm font-bold text-[#161210] transition-all hover:-translate-y-0.5 hover:bg-[#DFB36B] active:scale-[0.98]"
            >
              Jelajahi Menu
            </a>
            <a
              href="#outlets"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#C89B54] bg-transparent px-6 py-3 text-sm font-semibold text-[#C89B54] transition-colors hover:bg-[#211B18] active:scale-[0.98]"
            >
              <MapPin size={18} aria-hidden="true" />
              <span>Lihat 4 Cabang</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#3A2F29] pt-5 text-sm text-[#B8ACA0]">
            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="text-[#6BB37E]" aria-hidden="true" />
              <span>
                {openCount > 0
                  ? `${openCount} dari 4 cabang sedang buka (${formatted} WIB)`
                  : `Jam operasional mulai 07.00 WIB (${formatted} WIB)`}
              </span>
            </span>
            <span className="text-[#9B8F84]">Bukit Jarian · Gunung Kencana · Lodaya · Panaitan</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-[#3A2F29] bg-[#211B18]">
            <img
              src="/images/hero-sanctuary.svg"
              alt="Suasana ruang sanctuary Ekara Coffee & Eatery Bukit Jarian dengan lengkungan vintage dan lampu hangat"
              width={600}
              height={750}
              fetchPriority="high"
              className="h-auto w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161210] via-[#161210]/60 to-transparent" />
            <p className="absolute right-4 bottom-4 left-4 text-xs tracking-wide text-[#B8ACA0]">
              Ilustrasi konsep Ekara Flagship, Jl. Bukit Jarian No.17 Bandung
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
