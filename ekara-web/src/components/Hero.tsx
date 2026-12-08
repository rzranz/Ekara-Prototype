import { ArrowDown, Clock, MapPin } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import outletsData from '../data/outlets.json';
import { getWibTime, isOutletOpenWib } from '../utils/wibTime';
import { CandlelightCanvas } from './CandlelightCanvas';

export function Hero() {
  const openCount = outletsData.outlets.filter((o) => isOutletOpenWib(o)).length;
  const { formatted } = getWibTime();

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#161210] pt-20 pb-16"
    >
      {/* Atmospheric Hogwarts Dark Academia backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 35%, rgba(200, 155, 84, 0.16) 0%, rgba(140, 74, 50, 0.08) 45%, rgba(22, 18, 16, 0.98) 100%)',
        }}
      />

      {/* Subtle Gothic sanctuary arch silhouette behind hero */}
      <img
        src="/images/hero-sanctuary.svg"
        alt="Ilustrasi arsitektur sanctuary Ekara Coffee Bukit Jarian bernuansa vintage"
        width={600}
        height={750}
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-screen"
      />

      {/* Floating candlelight embers */}
      <CandlelightCanvas />

      {/* Bottom vignette fade into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#161210] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#C89B54] uppercase">
            Ekara Coffee &amp; Eatery · Bandung
          </p>

          <h1 className="font-serif-display mt-5 pb-1 text-4xl leading-[1.1] font-semibold tracking-tight text-[#F4EFE6] sm:text-6xl lg:text-7xl">
            Your Coffee. Your Home.{' '}
            <span className="block italic text-[#C89B54] sm:inline">Your Sanctuary.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[54ch] text-base leading-relaxed text-[#B8ACA0] sm:text-lg">
            Rumah kedua bernuansa vintage dan dark academia di empat sudut Bandung. Kopi aren
            signature, sajian hangat, dan meja biliar hingga pukul 02.00 WIB.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-md bg-[#C89B54] px-7 py-3 text-xs font-bold tracking-[0.14em] text-[#161210] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DFB36B] active:scale-[0.98]"
          >
            Jelajahi Menu
          </a>
          <a
            href="#outlets"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#C89B54]/70 bg-[#161210]/60 px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#F4EFE6] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#C89B54] hover:bg-[#211B18] active:scale-[0.98]"
          >
            <MapPin size={16} className="text-[#C89B54]" aria-hidden="true" />
            <span>Temukan 4 Cabang</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs tracking-wide text-[#B8ACA0]"
        >
          <span className="inline-flex items-center gap-2">
            <Clock size={15} className="text-[#6BB37E]" aria-hidden="true" />
            <span>
              {openCount > 0
                ? `${openCount} dari 4 cabang sedang buka (${formatted} WIB)`
                : `Buka kembali pukul 07.00 WIB (${formatted} WIB)`}
            </span>
          </span>
          <span className="text-[#9B8F84]">Bukit Jarian · Gunung Kencana · Lodaya · Panaitan</span>
        </motion.div>
      </div>

      <a
        href="#story"
        aria-label="Gulir ke cerita Ekara"
        className="absolute bottom-6 left-1/2 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-x-1/2 items-center justify-center text-[#C89B54]/80 transition-colors hover:text-[#DFB36B]"
      >
        <ArrowDown size={20} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
