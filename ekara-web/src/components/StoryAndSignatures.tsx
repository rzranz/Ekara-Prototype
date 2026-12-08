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
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-medium tracking-[0.24em] text-[#C89B54] uppercase">
            Cerita Ekara
          </p>
          <h2 className="font-serif-display mt-3 pb-1 text-4xl leading-[1.08] font-normal text-[#F4EFE6] sm:text-5xl lg:text-[3.5rem]">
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
              Di Bukit Jarian, interior kayu gelap, rak buku vintage, dan cahaya temaram
              menghadirkan nuansa dunia sihir ala Hogwarts, lengkap dengan meja biliar dan area
              outdoor yang lapang. Sementara Gunung Kencana, Lodaya, dan Panaitan hadir dengan
              ritme yang pas untuk kopi pagi maupun kerja seharian.
            </p>
          </div>

          {/* Editorial Signature Ledger */}
          <div className="mt-10 border-t border-[#3A2F29] pt-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif-display text-3xl font-normal italic text-[#F4EFE6]">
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
                      <span className="font-serif-display text-2xl font-medium text-[#F4EFE6] transition-colors group-hover:text-[#C89B54]">
                        {item.name}
                      </span>
                      <span className="text-[11px] tracking-wider text-[#9B8F84] uppercase">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#B8ACA0]">{item.description}</p>
                  </div>
                  <span className="shrink-0 font-bold text-[#C89B54]">
                    {formatRupiah(item.price)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Right: Overlapping Hogwarts-style arched photography composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-t-[240px] rounded-b-xl border border-[#C89B54]/40 bg-[#211B18] shadow-2xl">
              <img
                src="/images/hogwarts-library.jpg"
                alt="Interior dark academia dengan rak buku kayu dan cermin antik bernuansa Hogwarts"
                width={1200}
                height={1600}
                loading="lazy"
                className="h-[480px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[560px]"
              />
            </div>

            {/* Overlapping signature drink photo card inspired by cold-n-brew */}
            <div className="mt-4 flex items-center gap-4 rounded-xl border border-[#3A2F29] bg-[#211B18]/95 p-3.5 shadow-xl backdrop-blur-sm sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-sm">
              <img
                src="/images/ekara-drink.jpg"
                alt="Iced Golden Eagle dan roti bakar khas Ekara Coffee"
                width={1200}
                height={900}
                loading="lazy"
                className="h-20 w-24 shrink-0 rounded-lg object-cover"
              />
              <div>
                <p className="font-serif-display text-xl italic text-[#C89B54]">
                  Golden Eagle &amp; Toast
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#B8ACA0]">
                  Foto asli racikan Ekara, menemani obrolan malam hingga 02.00 WIB.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
