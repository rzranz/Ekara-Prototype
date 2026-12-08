import { useEffect } from 'react';
import { ArrowSquareOut, X } from '@phosphor-icons/react';
import outletsData from '../data/outlets.json';

interface GoFoodModalProps {
  open: boolean;
  onClose: () => void;
}

export function GoFoodModal({ open, onClose }: GoFoodModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gofood-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A18]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[#E6E0D4] bg-[#FFFFFF] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6E0D4] pb-4">
          <div>
            <h3
              id="gofood-modal-title"
              className="font-serif-display text-3xl font-medium text-[#181A18]"
            >
              Pesan Antar via GoFood
            </h3>
            <p className="mt-1 text-sm text-[#524E48]">
              Pilih cabang Ekara terdekat untuk melanjutkan pemesanan.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pilihan GoFood"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#E6E0D4] bg-[#FAF8F4] text-[#181A18] transition-colors hover:border-[#1A4731]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-4 space-y-3">
          {outletsData.outlets.map((outlet) => (
            <li key={outlet.id}>
              <a
                href={outlet.gofoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between gap-4 rounded-lg border border-[#E6E0D4] bg-[#FAF8F4] px-4 py-3 transition-colors hover:border-[#1A4731] hover:bg-[#FFFFFF]"
              >
                <div>
                  <p className="font-semibold text-[#181A18]">Ekara {outlet.name}</p>
                  <p className="text-xs text-[#524E48]">{outlet.hoursLabel}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1A4731]">
                  <span>Buka</span>
                  <ArrowSquareOut size={16} aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-xs leading-relaxed text-[#524E48]">
          Catatan: Harga pada platform pesan antar dapat sedikit berbeda dari harga dine-in.
        </p>
      </div>
    </div>
  );
}
