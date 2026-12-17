import React from 'react';
import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#030816] pt-28 sm:pt-36 pb-16 sm:pb-24">
      {/* Calm therapy atmosphere: softly blended Małopolska twilight mist + organic breath waves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/malopolska-dawn.jpg"
          alt=""
          aria-hidden="true"
          decoding="async"
          className="h-[780px] w-full object-cover object-center opacity-[0.22]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030816]/82 via-[#040C20]/66 to-[#030816]" />
        <div className="hero-ambient absolute inset-0" />

        {/* Organic flowing silk / breath-wave contours */}
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[680px] w-full opacity-55"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="wave-1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
              <stop offset="30%" stopColor="#93C5FD" stopOpacity="0.24" />
              <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
              <stop offset="45%" stopColor="#BFDBFE" stopOpacity="0.18" />
              <stop offset="80%" stopColor="#60A5FA" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-80 260 C 240 160, 480 340, 760 250 C 1040 160, 1240 280, 1520 210"
            stroke="url(#wave-1)"
            strokeWidth="1.25"
          />
          <path
            d="M-80 315 C 260 225, 520 390, 810 295 C 1080 205, 1260 320, 1520 255"
            stroke="url(#wave-2)"
            strokeWidth="1"
          />
          <path
            d="M-80 375 C 290 295, 560 440, 850 350 C 1110 265, 1280 370, 1520 315"
            stroke="url(#wave-1)"
            strokeWidth="0.85"
            strokeOpacity="0.65"
          />
          <circle
            cx="720"
            cy="270"
            r="260"
            stroke="url(#wave-2)"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />
          <circle
            cx="720"
            cy="270"
            r="390"
            stroke="url(#wave-1)"
            strokeWidth="0.75"
            strokeOpacity="0.3"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-[920px] text-center">
          <div className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-sky-300/25 bg-[#07142D]/80 px-4 py-1.5 text-xs sm:text-[13px] font-medium text-sky-200">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>Województwo Małopolskie · Program na lata 2027–2029</span>
          </div>

          <h1
            style={{ animationDelay: '0.07s' }}
            className="hero-enter mt-7 pb-2 font-display text-[clamp(44px,8.2vw,104px)] font-extrabold leading-[1.06] tracking-[-0.045em] text-gradient-hero"
          >
            Terapia ma
            <br className="sm:hidden" /> wiele twarzy
          </h1>

          <p
            style={{ animationDelay: '0.14s' }}
            className="hero-enter mx-auto mt-6 max-w-[780px] text-[16px] sm:text-[19px] font-normal leading-[1.65] text-[#C8D8F2]"
          >
            „Program polityki zdrowotnej w zakresie edukacji i przełamywania
            barier w korzystaniu z psychoterapii w depresji wśród mężczyzn w
            wieku 25–59 lat w województwie małopolskim na lata 2027–2029.”
          </p>

          <div
            style={{ animationDelay: '0.2s' }}
            className="hero-enter mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href="#przewodnik"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#040B1C] transition duration-200 hover:-translate-y-0.5 hover:bg-sky-50"
            >
              <span>Uruchom przewodnik</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#dzialy"
              className="group inline-flex items-center gap-2 rounded-full border border-sky-200/25 bg-[#081530]/85 px-7 py-3.5 text-sm sm:text-[15px] font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:border-sky-300/45 hover:bg-[#0D1F44]"
            >
              <span>Przeglądaj działy edukacyjne</span>
              <ArrowDown className="h-4 w-4 text-sky-300 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>

          <div
            style={{ animationDelay: '0.28s' }}
            className="hero-enter mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#90A8CE]"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
              Bez logowania i podawania danych osobowych
            </span>
            <span className="hidden sm:inline text-sky-400/35">•</span>
            <span>Bezpłatna i ogólnodostępna platforma</span>
            <span className="hidden sm:inline text-sky-400/35">•</span>
            <span>Dostosowana do wszystkich urządzeń</span>
          </div>
        </div>

        {/* 3-panel symmetrical editorial showcase (flat GPU composite, zero scroll lag) */}
        <div className="relative mt-14 sm:mt-20">
          <div className="relative mx-auto flex max-w-[1160px] flex-col md:flex-row items-center justify-center">
            {/* Left panel */}
            <figure
              style={{ animationDelay: '0.26s' }}
              className="hero-enter hidden md:block w-[30%] shrink-0 -mr-8 z-10 overflow-hidden rounded-[22px] border border-sky-200/15 bg-navy-900 opacity-95 shadow-lg transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/images/therapy-dialogue.jpg"
                  alt="Spokojna rozmowa ze specjalistą w nowoczesnym gabinecie"
                  className="h-full w-full object-cover"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030816]/80 via-transparent to-transparent" />
                <figcaption className="glass-pill absolute bottom-3.5 left-3.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-sky-100">
                  Rozmowa bez oceniania
                </figcaption>
              </div>
            </figure>

            {/* Center primary stage */}
            <figure
              style={{ animationDelay: '0.18s' }}
              className="hero-enter relative z-20 w-full md:w-[52%] shrink-0 overflow-hidden rounded-[26px] border border-sky-200/25 bg-navy-900 shadow-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/hero-studio.jpg"
                  alt="Nowoczesna, spokojna przestrzeń gabinetu terapeutycznego"
                  className="h-full w-full object-cover"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030816]/85 via-[#030816]/15 to-transparent" />
                <div className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/15" />

                <div className="absolute left-4 top-4 glass-pill rounded-full px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-sky-200">
                  Ochrona Zdrowia · Małopolska
                </div>

                <figcaption className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="glass-pill rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-white">
                    Bezpieczna przestrzeń na pierwszy krok
                  </span>
                  <span className="glass-pill hidden lg:inline-block rounded-full px-3.5 py-1.5 text-xs text-sky-200/90">
                    Psychoterapia · Terapia zajęciowa
                  </span>
                </figcaption>
              </div>
            </figure>

            {/* Right panel */}
            <figure
              style={{ animationDelay: '0.32s' }}
              className="hero-enter hidden md:block w-[30%] shrink-0 -ml-8 z-10 overflow-hidden rounded-[22px] border border-sky-200/15 bg-navy-900 opacity-95 shadow-lg transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/images/therapy-routine.jpg"
                  alt="Odbudowa codziennej równowagi i spokoju"
                  className="h-full w-full object-cover"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030816]/80 via-transparent to-transparent" />
                <figcaption className="glass-pill absolute bottom-3.5 right-3.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-sky-100">
                  Powrót do codzienności
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Seamless bottom fade into page canvas */}
          <div className="pointer-events-none absolute inset-x-0 -bottom-6 h-24 bg-gradient-to-t from-[#030816] via-[#030816]/75 to-transparent z-30" />
        </div>
      </div>
    </section>
  );
}
