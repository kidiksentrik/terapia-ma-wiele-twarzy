import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';

export default function WelcomeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020612]/78 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="hero-enter glass-modal relative w-full max-w-lg overflow-hidden rounded-[28px] p-7 sm:p-9 text-center"
      >
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Zamknij okno powitalne"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition hover:bg-white/[0.12] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="welcome-modal-title"
          className="mt-2 font-display text-2xl sm:text-[28px] font-bold leading-[1.3] tracking-[-0.02em] text-white"
        >
          Witamy na stronie poglądowej, do projektu polityki zdrowotnej z
          Ochrony Zdrowia. Zapraszamy :)
        </h2>

        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#A6B8D6]">
          Prezentacja koncepcji programu{' '}
          <span className="font-medium text-sky-200">
            „Terapia ma wiele twarzy”
          </span>{' '}
          dla województwa małopolskiego na lata 2027–2029.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#040B1C] transition duration-200 hover:-translate-y-0.5 hover:bg-sky-50"
          >
            <span>Wejdź na stronę</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7389AE]">
          Województwo Małopolskie · 2027–2029
        </p>
      </div>
    </div>
  );
}
