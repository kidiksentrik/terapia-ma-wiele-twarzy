import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Info } from 'lucide-react';
import { Reveal } from './Reveal';

const FAQS = [
  {
    q: 'Czy korzystanie z platformy wymaga logowania lub podawania danych osobowych?',
    a: 'Nie. Platforma „Terapia ma wiele twarzy” jest całkowicie bezpłatna, ogólnodostępna i dostosowana do wszystkich urządzeń. Wszystkie działy edukacyjne, interaktywny przewodnik, filmy i informator są dostępne bez zakładania konta i bez podawania jakichkolwiek danych.',
  },
  {
    q: 'Czy interaktywny przewodnik diagnozuje depresję lub dobiera leczenie?',
    a: 'Nie. Przewodnik „Poznaj siebie i swoje możliwości” służy wyłącznie edukacji — na podstawie zainteresowań i preferencji użytkownika kieruje do odpowiednich działów i filmów, lecz nie stawia diagnozy i sam nie dobiera metod leczenia.',
  },
  {
    q: 'Kto występuje w 10 filmach edukacyjnych?',
    a: 'W krótkich, 4–5-minutowych filmach edukacyjnych występują specjaliści: psychiatra, psycholog oraz terapeuta zajęciowy, którzy przystępnie omawiają przebieg poszczególnych form terapii, rolę pacjenta oraz sposoby rozpoczęcia pomocy w Małopolsce.',
  },
  {
    q: 'Czy do pierwszej wizyty w województwie małopolskim potrzebuję skierowania?',
    a: 'Do lekarza psychiatry oraz do Punktu Zgłoszeniowo-Koordynacyjnego Centrum Zdrowia Psychicznego (CZP) w ramach NFZ nie potrzebujesz skierowania. Skierowanie na bezpłatną psychoterapię może wystawić psychiatra lub lekarz rodzinny (POZ).',
  },
  {
    q: 'Czy z materiałów mogą korzystać także bliscy mężczyzn zmagających się z depresją?',
    a: 'Tak. Na platformie znajduje się dedykowany dział „Materiały dla bliskich osób doświadczających depresji” z praktycznymi wskazówkami dotyczącymi rozmowy, wspierania bez presji oraz dbania o własne zasoby.',
  },
];

export default function FaqAndContact({ onOpenWelcome }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section
        id="faq"
        className="relative bg-[#030816] py-24 sm:py-28 border-t border-sky-200/[0.08]"
      >
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
              Najczęstsze pytania
            </p>
            <h2 className="mt-3 font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.12] tracking-[-0.03em] text-white">
              Wszystko, co warto wiedzieć o platformie
            </h2>
          </Reveal>

          <div className="mt-12 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.q} delay={idx * 0.04}>
                  <div
                    className={`overflow-hidden rounded-[18px] border transition-colors ${
                      isOpen
                        ? 'border-sky-300/25 bg-[#07132A]'
                        : 'border-sky-200/10 bg-[#050D20] hover:border-sky-200/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-base sm:text-[17px] font-semibold text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-sky-300 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-sm sm:text-[15px] leading-relaxed text-[#A8BAD7]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#040B1B] py-24 sm:py-28 border-t border-sky-200/[0.08]">
        <div className="cta-ambient pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-[960px] px-5 sm:px-8 text-center">
          <Reveal>
            <div className="glass-panel rounded-[30px] px-6 py-12 sm:px-14 sm:py-16">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-300">
                Terapia ma wiele twarzy · 2027–2029
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(30px,4.6vw,48px)] font-bold leading-[1.1] tracking-[-0.03em] text-gradient-silver">
                Wiedza pomaga zrobić pierwszy krok.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-[#ADC0DD]">
                Skorzystaj z bezpłatnego, anonimowego przewodnika po materiałach
                edukacyjnych lub przejdź od razu do informatora placówek w
                województwie małopolskim.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#przewodnik"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#040B1C] transition duration-200 hover:-translate-y-0.5 hover:bg-sky-50"
                >
                  <span>Uruchom przewodnik</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#informator"
                  className="inline-flex items-center gap-2 rounded-full border border-sky-200/25 bg-white/[0.05] px-6 py-3.5 text-sm font-medium text-sky-100 transition hover:border-sky-300/40 hover:bg-white/[0.1]"
                >
                  <span>Informator placówek w Małopolsce</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenWelcome}
                  className="inline-flex items-center gap-2 rounded-full border border-sky-200/15 bg-transparent px-5 py-3.5 text-sm font-medium text-[#9EB3D4] transition hover:text-white"
                >
                  <Info className="h-4 w-4 text-sky-300" />
                  <span>Powitanie projektu</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-sky-200/10 bg-[#030816] pt-9 pb-24 sm:pb-9">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 text-xs text-[#7991B8]">
          <div>
            <span className="font-semibold text-[#C8D8F0]">
              Terapia ma wiele twarzy
            </span>{' '}
            · Projekt polityki zdrowotnej (Ochrona Zdrowia) · Województwo
            Małopolskie 2027–2029
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#dzialy" className="hover:text-white transition">
              Działy
            </a>
            <a href="#przewodnik" className="hover:text-white transition">
              Przewodnik
            </a>
            <a href="#filmy" className="hover:text-white transition">
              Filmy
            </a>
            <a href="#informator" className="hover:text-white transition">
              Informator
            </a>
            <button
              type="button"
              onClick={onOpenWelcome}
              className="text-sky-300 hover:text-sky-200 transition"
            >
              Powitanie
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
