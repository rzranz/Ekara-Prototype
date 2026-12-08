import { motion } from 'motion/react';
import menuData from '../data/menu.json';
import { formatRupiah } from '../utils/wibTime';

export function StoryAndSignatures() {
  const featuredItems = menuData.items.filter((item) => item.featured);

  return (
    <section id="story" className="border-b border-[#3A2F29] bg-[#161210] py-14 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5"
        >
          <p className="text-xs font-semibold tracking-[0.15em] text-[#C89B54] uppercase">
            Cerita Ekara
          </p>
          <h2 className="font-serif-display mt-3 text-3xl leading-tight font-semibold text-[#F4EFE6] sm:text-4xl">
            Dari racikan minuman hangat menjadi rumah kedua di Bandung
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#B8ACA0]">
            <p>
              Berawal dari kecintaan pada racikan mocktail dan kopi susu gula aren, Ekara tumbuh
              menjadi ruang singgah untuk mahasiswa Ciumbuleuit, pekerja remote yang mencari sudut
              tenang, hingga komunitas malam yang bertahan sampai pukul 02.00 WIB.
            </p>
            <p>
              Di Bukit Jarian, interior kayu gelap dan pencahayaan hangat menghadirkan nuansa
              vintage ala dunia sihir, lengkap dengan meja biliar dan area outdoor yang lapang.
              Sementara Gunung Kencana, Lodaya, dan Panaitan hadir dengan ritme yang pas untuk
              kopi pagi maupun kerja seharian.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="rounded-xl border border-[#3A2F29] bg-[#211B18] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#3A2F29] pb-4">
              <h3 className="font-serif-display text-2xl font-semibold text-[#F4EFE6]">
                Signature di Meja Kami
              </h3>
              <a
                href="#menu"
                className="text-sm font-semibold text-[#C89B54] transition-colors hover:text-[#DFB36B]"
              >
                Lihat seluruh menu
              </a>
            </div>

            <ul className="divide-y divide-[#3A2F29]">
              {featuredItems.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-2 py-5 first:pt-5 last:pb-0 sm:flex-row sm:items-start sm:gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="font-serif-display text-xl font-semibold text-[#F4EFE6]">
                        {item.name}
                      </h4>
                      <span className="rounded bg-[#8C4A32]/30 px-2 py-0.5 text-xs font-medium text-[#F4EFE6]">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#B8ACA0]">
                      {item.description}
                    </p>
                  </div>
                  <p className="shrink-0 text-base font-bold text-[#C89B54]">
                    {formatRupiah(item.price)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
