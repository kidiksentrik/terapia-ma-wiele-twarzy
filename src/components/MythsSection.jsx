import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { Reveal } from './Reveal';

const MYTHS = [
  {
    id: 1,
    myth: '„Prawdziwy facet powinien sam sobie ze wszystkim poradzić.”',
    fact: 'Proszenie o profesjonalne wsparcie wymaga odwagi i świadomości. Tak jak leczymy kontuzję u lekarza czy fizjoterapeuty, tak samo warto zadbać o zdrowie psychiczne.',
  },
  {
    id: 2,
    myth: '„Depresja to tylko chwilowy smutek albo brak silnej woli.”',
    fact: 'Depresja jest realną chorobą medyczną. U mężczyzn często objawia się zmęczeniem, bezsennością, drażliwością, spadkiem koncentracji lub wycofaniem z relacji.',
  },
  {
    id: 3,
    myth: '„Psychoterapia to wieloletnie rozgrzebywanie przeszłości.”',
    fact: 'Nowoczesna terapia bywa bardzo konkretna i zadaniowa — skupia się na obecnych wyzwaniach, budowaniu narzędzi radzenia sobie i stopniowej poprawie jakości życia.',
  },
  {
    id: 4,
    myth: '„Jeśli pójdę do specjalisty, dowiedzą się o tym w pracy.”',
    fact: 'Rozmowy ze specjalistą są ściśle chronione tajemnicą zawodową. Udział w konsultacjach jest całkowicie dyskretny i nie jest przekazywany pracodawcy.',
  },
  {
    id: 5,
    myth: '„Terapia jest dopiero wtedy, gdy wszystko się już zawali.”',
    fact: 'Im wcześniej zauważysz pierwsze sygnały przeciążenia, tym szybciej i łatwiej można zatrzymać narastający kryzys oraz odzyskać codzienny komfort.',
  },
  {
    id: 6,
    myth: '„Rozmowa z obcą osobą nic nie zmieni w moim życiu.”',
    fact: 'Bezstronne, profesjonalne spojrzenie pomaga uporządkować chaos, zdjąć ciężar milczenia i znaleźć rozwiązania, których w samotności często nie widać.',
  },
];

export default function MythsSection() {
  const [revealedIds, setRevealedIds] = useState([1]);

  const toggleCard = (id) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allRevealed = revealedIds.length === MYTHS.length;

  const toggleAll = () => {
    setRevealedIds(allRevealed ? [] : MYTHS.map((m) => m.id));
  };

  return (
    <section
      id="fakty-i-mity"
      className="relative overflow-hidden bg-[#030816] py-24 sm:py-32 border-t border-sky-200/[0.08]"
    >
      <div className="myths-ambient pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
              Edukacja i przełamywanie barier
            </p>
            <h2 className="mt-3 font-display text-[clamp(30px,4.4vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
              Fakty i mity o psychoterapii
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#A6B8D6]">
              Kliknij wybraną kartę, aby sprawdzić, co na temat najczęstszych
              obaw mówi współczesna wiedza medyczna i terapeutyczna.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-300/20 bg-white/[0.06] px-5 py-2.5 text-xs sm:text-sm font-medium text-sky-100 transition hover:border-sky-300/40 hover:bg-white/[0.11]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-sky-300" />
            <span>{allRevealed ? 'Pokaż wszystkie mity' : 'Odkryj wszystkie fakty'}</span>
          </button>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MYTHS.map((item, idx) => {
            const isFact = revealedIds.includes(item.id);
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => toggleCard(item.id)}
                  className={`group relative flex h-full w-full flex-col justify-between rounded-[22px] p-7 text-left transition duration-200 hover:-translate-y-0.5 ${
                    isFact
                      ? 'border border-sky-400/35 bg-gradient-to-br from-blue-500/[0.14] via-sky-500/[0.08] to-[#08142E]/85'
                      : 'glass-card-subtle hover:border-sky-300/25 hover:bg-white/[0.055]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-[0.12em] ${
                          isFact
                            ? 'bg-sky-400/20 text-sky-200 border border-sky-300/30'
                            : 'bg-white/[0.06] text-[#9BB0D2] border border-white/10'
                        }`}
                      >
                        {isFact ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-sky-300" />
                            Fakt
                          </>
                        ) : (
                          <>
                            <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
                            Częsty mit
                          </>
                        )}
                      </span>
                      <span className="font-mono text-xs text-[#6D85AD]">
                        0{item.id}
                      </span>
                    </div>

                    <p
                      className={`mt-5 font-display leading-[1.4] tracking-[-0.01em] ${
                        isFact
                          ? 'text-sky-100/75 text-sm font-normal line-through decoration-sky-300/40'
                          : 'text-lg sm:text-[19px] font-semibold text-white'
                      }`}
                    >
                      {item.myth}
                    </p>

                    {isFact && (
                      <p className="mt-3.5 text-[15px] leading-relaxed text-white">
                        {item.fact}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs font-medium text-sky-300/90">
                    <span>
                      {isFact ? 'Kliknij, aby wrócić do mitu' : 'Kliknij, aby sprawdzić fakt'}
                    </span>
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      →
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
