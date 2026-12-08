import { motion } from 'motion/react';

export function StoryAndSignatures() {
  return (
    <section id="story" className="relative overflow-hidden bg-[#FAF8F4] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left: Clean White Editorial Story */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold tracking-[0.24em] text-[#1A4731] uppercase">
            Cerita Ekara
          </p>
          <h2 className="font-serif-display mt-3 pb-1 text-4xl leading-[1.08] font-normal text-[#181A18] sm:text-5xl lg:text-[3.5rem]">
            Dari racikan hangat menuju{' '}
            <span className="italic text-[#8A6220]">sanctuary</span> malam Bandung
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#524E48]">
            <p>
              Berawal dari kecintaan pada racikan mocktail dan kopi susu gula aren, Ekara tumbuh
              menjadi ruang singgah untuk mahasiswa Ciumbuleuit, pekerja remote yang mencari sudut
              tenang, hingga komunitas malam yang bertahan sampai pukul 02.00 WIB.
            </p>
            <p>
              Di Bukit Jarian, interior kayu gelap, rak buku vintage, dan cahaya temaram
              menghadirkan nuansa klasik ala Hogwarts, lengkap dengan meja biliar dan area outdoor
              yang lapang. Sementara Gunung Kencana, Lodaya, dan Panaitan hadir dengan ritme yang
              pas untuk kopi pagi maupun kerja seharian.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#E6E0D4] pt-7">
            <div>
              <p className="font-serif-display text-3xl font-normal italic text-[#1A4731]">
                07.00 - 02.00
              </p>
              <p className="mt-1 text-xs tracking-wide text-[#524E48] uppercase">
                Operasional Pagi hingga Dini Hari
              </p>
            </div>
            <div>
              <p className="font-serif-display text-3xl font-normal italic text-[#8A6220]">
                4 Cabang Bandung
              </p>
              <p className="mt-1 text-xs tracking-wide text-[#524E48] uppercase">
                Bukit Jarian · Gn. Kencana · Lodaya · Panaitan
              </p>
            </div>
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
            <div className="overflow-hidden rounded-t-[240px] rounded-b-xl border border-[#E6E0D4] bg-[#FFFFFF] shadow-xl">
              <img
                src="/images/hogwarts-library.jpg"
                alt="Interior dark academia dengan rak buku kayu dan cermin antik bernuansa Hogwarts"
                width={1200}
                height={1600}
                loading="lazy"
                className="h-[460px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[540px]"
              />
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-xl border border-[#E6E0D4] bg-[#FFFFFF] p-3.5 shadow-lg sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-sm">
              <img
                src="/images/ekara-drink.jpg"
                alt="Iced Golden Eagle dan roti bakar khas Ekara Coffee"
                width={1200}
                height={900}
                loading="lazy"
                className="h-20 w-24 shrink-0 rounded-lg object-cover"
              />
              <div>
                <p className="font-serif-display text-xl font-medium italic text-[#1A4731]">
                  Golden Eagle &amp; Toast
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#524E48]">
                  Racikan es kopi susu gula aren signature dan roti bakar hangat khas Ekara.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
