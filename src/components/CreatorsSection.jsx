import React from 'react';
import { Reveal } from './Reveal';

export default function CreatorsSection() {
  return (
    <div
      id="tworcy"
      className="scroll-mt-20 mt-16 sm:mt-20 pt-14 sm:pt-16 border-t border-sky-200/10"
    >
      <Reveal className="mx-auto max-w-[1120px]">
        <div className="glass-panel relative overflow-hidden rounded-[24px] px-6 py-10 sm:px-10 sm:py-12 text-center">
          <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/45 to-transparent" />

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            Twórcy projektu
          </p>
          <h3 className="mt-2.5 font-display text-[clamp(28px,4vw,42px)] font-bold leading-[1.12] tracking-[-0.03em] text-gradient-silver">
            TWÓRCY
          </h3>
          <p className="mt-4 text-[16px] sm:text-[18px] leading-relaxed text-[#D0E0F7] lg:whitespace-nowrap">
            Studentki I roku Terapii Zajęciowej 2026/2027, w składzie:{' '}
            <span className="font-semibold text-white">
              Julia Flaga, Kaja Florek, Justyna Adamaszek
            </span>
          </p>
        </div>
      </Reveal>
    </div>
  );
}
