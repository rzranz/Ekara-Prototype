import { motion } from 'motion/react';
import menuData from '../data/menu.json';
import { formatRupiah } from '../utils/wibTime';

export function StoryAndSignatures() {
  const featuredItems = menuData.items.filter((item) => item.featured);

  return (
    <section id="story" className="relative overflow-hidden bg-[#161210] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left: Free-flowing editorial narrative */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C89B54] uppercase">
            Cerita Ekara
          </p>
          <h2 className="font-serif-display mt-3 pb-1 text-3xl leading-[1.15] font-semibold text-[#F4EFE6] sm:text-5xl">
            Dari racikan hangat menuju{' '}
            <span className="italic text-[#C89B54]">sanctuary</span> malam Bandung
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#B8ACA0]">
            <p>
              Berawal dari kecintaan pada racikan mocktail dan kopi susu gula aren, Ekara tumbuh
              menjadi ruang singgah untuk mahasiswa Ciumbuleuit, pekerja remote yang mencari sudut
              tenang, hingga komunitas malam yang bertahan sampai pukul 02.00 WIB.
            </p>
            <p>
              Di Bukit Jarian, interior kayu gelap, lengkungan klasik, dan cahaya temaram
              menghadirkan nuansa vintage ala dunia sihir, lengkap dengan meja biliar dan area
              outdoor yang lapang. Sementara Gunung Kencana, Lodaya, dan Panaitan hadir dengan
              ritme yang pas untuk kopi pagi maupun kerja seharian.
            </p>
          </div>

          {/* Editorial Signature Ledger without heavy card box */}
          <div className="mt-10 border-t border-[#3A2F29] pt-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif-display text-2xl font-semibold text-[#F4EFE6]">
                Racikan Ikonik
              </h3>
              <a
                href="#menu"
                className="text-xs font-semibold tracking-[0.14em] text-[#C89B54] uppercase transition-colors hover:text-[#DFB36B]"
              >
                Lihat Semua Menu
              </a>
            </div>

            <ul className="mt-5 divide-y divide-[#3A2F29]/70">
              {featuredItems.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group flex items-baseline justify-between gap-4 py-4"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-serif-display text-xl font-semibold text-[#F4EFE6] transition-colors group-hover:text-[#C89B54]">
                        {item.name}
                      </span>
                      <span className="text-xs tracking-wider text-[#9B8F84] uppercase">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#B8ACA0]">{item.description}</p>
                  </div>
                  <span className="shrink-0 font-semibold text-[#C89B54]">
                    {formatRupiah(item.price)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Right: Overlapping Hogwarts-style arched editorial composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-t-[200px] rounded-b-xl border border-[#C89B54]/35 bg-[#211B18] shadow-2xl">
              <img
                src="/images/hero-sanctuary.svg"
                alt="Lengkungan vintage sanctuary Ekara Coffee & Eatery di Bukit Jarian Bandung"
                width={600}
                height={750}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Overlapping floating quote note inspired by cold-n-brew layering */}
            <div className="mt-4 rounded-xl border border-[#3A2F29] bg-[#211B18]/95 p-5 backdrop-blur-sm sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-xs">
              <p className="font-serif-display text-lg italic text-[#C89B54]">
                &ldquo;Open until 02.00 WIB&rdquo;
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#B8ACA0]">
                Cabang Bukit Jarian &amp; Lodaya menemani obrolan larut malam, sesi biliar, dan
                tugas hingga dini hari.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
