import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle, Copy, WhatsappLogo } from '@phosphor-icons/react';
import outletsData from '../data/outlets.json';

interface RsvpSectionProps {
  preselectedOutlet: string;
}

const AREAS = ['Indoor (Non-Smoking)', 'Indoor (Smoking)', 'Outdoor', 'Area Biliar (Bukit Jarian)'];

export function RsvpSection({ preselectedOutlet }: RsvpSectionProps) {
  const [name, setName] = useState('');
  const [outlet, setOutlet] = useState(outletsData.outlets[0].name);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('2');
  const [area, setArea] = useState(AREAS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedOutlet) {
      setOutlet(preselectedOutlet);
    }
  }, [preselectedOutlet]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Nama pemesan wajib diisi.';
    if (!date) nextErrors.date = 'Pilih tanggal kedatangan.';
    if (!time) nextErrors.time = 'Pilih jam kedatangan.';
    const guestCount = Number(guests);
    if (!guestCount || guestCount < 1 || guestCount > 40) {
      nextErrors.guests = 'Masukkan jumlah tamu antara 1 hingga 40 orang.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      'Halo Ekara Coffee & Eatery, saya ingin melakukan reservasi meja:',
      `Nama: ${name.trim()}`,
      `Cabang: Ekara ${outlet}`,
      `Tanggal: ${date}`,
      `Jam: ${time} WIB`,
      `Jumlah Tamu: ${guests} orang`,
      `Area: ${area}`,
    ];
    if (notes.trim()) {
      lines.push(`Catatan: ${notes.trim()}`);
    }

    const message = lines.join('\n');
    const waUrl = `https://wa.me/${outletsData.brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setSubmittedMessage(message);
    setCopied(false);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="reserve" className="border-b border-[#3A2F29] bg-[#161210] py-14 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.15em] text-[#C89B54] uppercase">
            Reservasi Meja
          </p>
          <h2 className="font-serif-display mt-2 pb-1 text-4xl font-normal text-[#F4EFE6] sm:text-5xl">
            Amankan Meja <span className="italic text-[#C89B54]">Sebelum Tiba</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B8ACA0] sm:text-base">
            Datang bersama rombongan, butuh sudut tenang untuk WFC, atau ingin memesan area dekat
            meja biliar? Isi detail kunjungan Anda, lalu kirim format pesan otomatis langsung ke
            WhatsApp resmi Ekara ({outletsData.brand.whatsappDisplay}).
          </p>

          <div className="mt-6 rounded-xl border border-[#3A2F29] bg-[#211B18] p-5 text-sm text-[#B8ACA0]">
            <p className="font-semibold text-[#F4EFE6]">Jam Layanan Cabang:</p>
            <ul className="mt-2 space-y-1.5">
              <li>Bukit Jarian: 08.00 - 02.00 WIB</li>
              <li>Gunung Kencana: 08.00 - 23.00 WIB</li>
              <li>Lodaya (Banteng): 07.00 - 02.00 WIB</li>
              <li>Panaitan: 07.00 - 22.00 WIB</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#3A2F29] bg-[#211B18] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="rsvp-name" className="mb-2 block text-sm font-medium text-[#F4EFE6]">
                  Nama Lengkap
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'rsvp-name-error' : undefined}
                  className="min-h-[44px] w-full rounded-lg border border-[#3A2F29] bg-[#161210] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#9B8F84] focus:border-[#C89B54] focus:outline-none"
                />
                {errors.name && (
                  <p id="rsvp-name-error" className="mt-1.5 text-xs font-medium text-[#E58589]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="rsvp-outlet" className="mb-2 block text-sm font-medium text-[#F4EFE6]">
                  Pilih Cabang
                </label>
                <select
                  id="rsvp-outlet"
                  value={outlet}
                  onChange={(e) => setOutlet(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-[#3A2F29] bg-[#161210] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C89B54] focus:outline-none"
                >
                  {outletsData.outlets.map((o) => (
                    <option key={o.id} value={o.name}>
                      Ekara {o.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="rsvp-area" className="mb-2 block text-sm font-medium text-[#F4EFE6]">
                  Preferensi Area
                </label>
                <select
                  id="rsvp-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-[#3A2F29] bg-[#161210] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C89B54] focus:outline-none"
                >
                  {AREAS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="rsvp-date" className="mb-2 block text-sm font-medium text-[#F4EFE6]">
                  Tanggal Kedatangan
                </label>
                <input
                  id="rsvp-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'rsvp-date-error' : undefined}
                  className="min-h-[44px] w-full rounded-lg border border-[#3A2F29] bg-[#161210] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C89B54] focus:outline-none"
                />
                {errors.date && (
                  <p id="rsvp-date-error" className="mt-1.5 text-xs font-medium text-[#E58589]">
                    {errors.date}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="rsvp-time" className="mb-2 block text-sm font-medium text-[#F4EFE6]">
                  Jam Kedatangan (WIB)
                </label>
                <input
                  id="rsvp-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  aria-invalid={Boolean(errors.time)}
                  aria-describedby={errors.time ? 'rsvp-time-error' : undefined}
                  className="min-h-[44px] w-full rounded-lg border border-[#3A2F29] bg-[#161210] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C89B54] focus:outline-none"
                />
                {errors.time && (
                  <p id="rsvp-time-error" className="mt-1.5 text-xs font-medium text-[#E58589]">
                    {errors.time}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="rsvp-guests" className="mb-2 block text-sm font-medium text-[#F4EFE6]">
                  Jumlah Orang
                </label>
                <input
                  id="rsvp-guests"
                  type="number"
                  min={1}
                  max={40}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  aria-invalid={Boolean(errors.guests)}
                  aria-describedby={errors.guests ? 'rsvp-guests-error' : undefined}
                  className="min-h-[44px] w-full rounded-lg border border-[#3A2F29] bg-[#161210] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C89B54] focus:outline-none"
                />
                {errors.guests && (
                  <p id="rsvp-guests-error" className="mt-1.5 text-xs font-medium text-[#E58589]">
                    {errors.guests}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="rsvp-notes" className="mb-2 block text-sm font-medium text-[#F4EFE6]">
                  Catatan Tambahan (Opsional)
                </label>
                <input
                  id="rsvp-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: dekat stopkontak"
                  className="min-h-[44px] w-full rounded-lg border border-[#3A2F29] bg-[#161210] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#9B8F84] focus:border-[#C89B54] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C89B54] px-6 py-3 text-sm font-bold text-[#161210] transition-all hover:-translate-y-0.5 hover:bg-[#DFB36B] active:scale-[0.98]"
            >
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
              <span>Kirim Reservasi via WhatsApp</span>
            </button>

            {submittedMessage && (
              <div
                role="status"
                className="mt-5 rounded-lg border border-[#4E8A5E] bg-[#4E8A5E]/10 p-4 text-sm text-[#F4EFE6]"
              >
                <div className="flex items-center gap-2 font-semibold text-[#6BB37E]">
                  <CheckCircle size={18} aria-hidden="true" />
                  <span>Format pesan reservasi siap dikirim</span>
                </div>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#B8ACA0]">
                  {submittedMessage}
                </pre>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#3A2F29] bg-[#161210] px-3 py-1.5 text-xs font-semibold text-[#F4EFE6] hover:border-[#C89B54]"
                >
                  <Copy size={14} aria-hidden="true" />
                  <span>{copied ? 'Pesan Tersalin' : 'Salin Pesan'}</span>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
