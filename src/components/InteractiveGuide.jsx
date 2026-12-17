import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Info,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import { Reveal } from './Reveal';

const QUESTIONS = [
  {
    id: 'style',
    step: 'Pytanie 1 z 3',
    question: 'Jaki sposób poznawania i pracy nad sobą jest Ci obecnie najbliższy?',
    options: [
      {
        value: 'talk',
        title: 'Konkretna rozmowa i zrozumienie mechanizmów',
        desc: 'Chcę wiedzieć, jak działają myśli, emocje i rozmowa ze specjalistą.',
      },
      {
        value: 'action',
        title: 'Praktyczne działanie i codzienna rutyna',
        desc: 'Bliskie jest mi odzyskiwanie rytmu dnia, energii i sprawczości w praktyce.',
      },
      {
        value: 'creative',
        title: 'Doświadczenie, muzyka, obraz lub ruch',
        desc: 'Wolę formy ekspresji, w których nie wszystko trzeba od razu ubrać w słowa.',
      },
      {
        value: 'group',
        title: 'Kontakt z innymi i wymiana doświadczeń',
        desc: 'Chcę zobaczyć, jak wyglądają grupy wsparcia, terapia grupowa i rehabilitacja.',
      },
    ],
  },
  {
    id: 'need',
    step: 'Pytanie 2 z 3',
    question: 'Czego najbardziej potrzebujesz na tym etapie?',
    options: [
      {
        value: 'basics',
        title: 'Zrozumieć, czym właściwie jest profesjonalna pomoc',
        desc: 'Porównanie form wsparcia bez oceniania i zbędnych formalności.',
      },
      {
        value: 'first-step',
        title: 'Oswoić się z myślą o pierwszej wizycie',
        desc: 'Chcę wiedzieć, jak wygląda pierwszy kontakt i gdzie szukać placówek w Małopolsce.',
      },
      {
        value: 'daily',
        title: 'Wsparcia w powrocie do codziennego funkcjonowania',
        desc: 'Praca, obowiązki, sen i stopniowa odbudowa aktywności.',
      },
      {
        value: 'family',
        title: 'Szukam wiedzy, jak pomóc bliskiej osobie',
        desc: 'Chcę mądrze wspierać partnera, brata, tatę lub przyjaciela.',
      },
    ],
  },
  {
    id: 'format',
    step: 'Pytanie 3 z 3',
    question: 'W jakiej formie najwygodniej przyswajasz takie informacje?',
    options: [
      {
        value: 'video',
        title: 'Krótkie filmy edukacyjne (4–5 minut)',
        desc: 'Wypowiedzi psychiatry, psychologa i terapeuty zajęciowego.',
      },
      {
        value: 'reading',
        title: 'Przejrzyste opracowania w działach tematycznych',
        desc: 'Konkretny podział: przebieg, cel, charakter pracy i rola pacjenta.',
      },
      {
        value: 'directory',
        title: 'Konkretna lista placówek i telefonów w Małopolsce',
        desc: 'Szybki przegląd sprawdzonych miejsc pomocy w regionie.',
      },
    ],
  },
];

function buildRecommendations(answers) {
  const modules = [];
  const videos = [];

  if (answers.style === 'talk') {
    modules.push({ id: 'psychoterapia', label: 'Psychoterapia i jej główne podejścia' });
    videos.push('03 · Terapia poznawczo-behawioralna', '04 · Terapia psychodynamiczna');
  } else if (answers.style === 'action') {
    modules.push({ id: 'terapia-zajeciowa', label: 'Terapia zajęciowa w psychiatrii' });
    videos.push('06 · Terapia zajęciowa w psychiatrii', '05 · Terapia interpersonalna i aktywizacja behawioralna');
  } else if (answers.style === 'creative') {
    modules.push({ id: 'metody-tworcze', label: 'Metody twórcze i doświadczeniowe' });
    videos.push('07 · Arteterapia, muzykoterapia i dramaterapia', '02 · Czy każda terapia wygląda tak samo?');
  } else {
    modules.push({ id: 'terapia-grupowa', label: 'Terapia grupowa i rehabilitacja psychiatryczna' });
    videos.push('08 · Terapia grupowa i grupy wsparcia', '09 · Rehabilitacja psychiatryczna i powrót do codzienności');
  }

  if (answers.need === 'family') {
    modules.push({ id: 'dla-bliskich', label: 'Materiały dla bliskich osób doświadczających depresji' });
    videos.push('01 · Czym jest profesjonalna pomoc w depresji?');
  } else if (answers.need === 'first-step') {
    modules.push({ id: 'pierwszy-kontakt', label: 'Pierwszy kontakt ze specjalistą' });
    modules.push({ id: 'informator', label: 'Informator o miejscach pomocy w Małopolsce' });
    videos.push('10 · Jak rozpocząć pomoc w województwie małopolskim?');
  } else if (answers.need === 'daily') {
    if (!modules.some((m) => m.id === 'terapia-zajeciowa')) {
      modules.push({ id: 'terapia-zajeciowa', label: 'Terapia zajęciowa w psychiatrii' });
    }
    videos.push('09 · Rehabilitacja psychiatryczna i powrót do codzienności');
  } else {
    modules.push({ id: 'pierwszy-kontakt', label: 'Pierwszy kontakt ze specjalistą' });
    videos.push('01 · Czym jest profesjonalna pomoc w depresji?');
  }

  const formatTip =
    answers.format === 'video'
      ? 'Na początek polecamy obejrzenie 2–3 krótkich filmów (4–5 min) poniżej.'
      : answers.format === 'directory'
      ? 'Poniżej znajdziesz bezpośrednie przejście do informatora placówek w Małopolsce.'
      : 'Kliknij polecany dział edukacyjny, aby od razu otworzyć jego opis na stronie.';

  return {
    modules: modules.slice(0, 3),
    videos: [...new Set(videos)].slice(0, 3),
    formatTip,
  };
}

export default function InteractiveGuide({ onJumpToModule }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUESTIONS[stepIndex];

  const handleSelectOption = (value) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(nextAnswers);

    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResult(false);
  };

  const result = showResult ? buildRecommendations(answers) : null;

  return (
    <section
      id="przewodnik"
      className="relative overflow-hidden bg-gradient-to-b from-[#040B1B] via-[#07132B] to-[#040B1B] py-24 sm:py-32 border-t border-sky-200/[0.08]"
    >
      <div className="myths-ambient pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1000px] px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
            Interaktywny przewodnik
          </p>
          <h2 className="mt-3 font-display text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.12] tracking-[-0.03em] text-white">
            Poznaj siebie i swoje możliwości
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-[#A6B8D6]">
            Odpowiedz na 3 krótkie pytania oparte wyłącznie na Twoich
            zainteresowaniach i preferencjach. Przewodnik podpowie, od których
            materiałów edukacyjnych i filmów warto zacząć — bez zapisywania
            jakichkolwiek danych.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <div className="glass-panel rounded-[28px] p-6 sm:p-10">
            {/* Progress indicator */}
            <div className="flex items-center justify-between gap-4 border-b border-sky-200/10 pb-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-300/25 bg-sky-400/15 text-sky-300">
                  <Compass className="h-4.5 w-4.5" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-sky-200">
                  {showResult ? 'Twoja mapa materiałów' : currentQuestion.step}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {QUESTIONS.map((q, idx) => (
                  <span
                    key={q.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      showResult || idx <= stepIndex
                        ? 'w-8 bg-sky-400'
                        : 'w-4 bg-white/15'
                    }`}
                  />
                ))}
              </div>
            </div>

            {!showResult ? (
              <div className="mt-7">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {currentQuestion.question}
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentQuestion.options.map((opt) => {
                    const isPicked = answers[currentQuestion.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelectOption(opt.value)}
                        className={`group flex flex-col justify-between rounded-[18px] border p-5 text-left transition duration-200 hover:-translate-y-0.5 ${
                          isPicked
                            ? 'border-sky-400/50 bg-sky-400/15'
                            : 'border-sky-200/12 bg-[#040C1E]/85 hover:border-sky-300/35 hover:bg-[#081634]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-base font-semibold text-white">
                              {opt.title}
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-sky-300 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#9CB0D0]">
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {stepIndex > 0 && (
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setStepIndex((i) => i - 1)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8FA6CB] transition hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Wróć do poprzedniego pytania</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Materiały dopasowane do Twoich preferencji
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A6B8D6]">
                      {result.formatTip}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/20 bg-white/[0.05] px-4 py-2 text-xs font-medium text-sky-100 transition hover:bg-white/[0.1]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-sky-300" />
                    <span>Wypełnij ponownie</span>
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Recommended sections */}
                  <div className="rounded-2xl border border-sky-200/15 bg-[#040C1E]/85 p-5">
                    <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
                      <BookOpen className="h-3.5 w-3.5" />
                      Polecane działy edukacyjne
                    </p>
                    <div className="mt-4 space-y-2.5">
                      {result.modules.map((mod) => (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => onJumpToModule(mod.id)}
                          className="group flex w-full items-center justify-between gap-2 rounded-xl border border-sky-200/12 bg-white/[0.04] px-4 py-3 text-left text-sm font-medium text-white transition hover:border-sky-300/35 hover:bg-sky-400/10"
                        >
                          <span>{mod.label}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-sky-300 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Recommended educational videos */}
                  <div className="rounded-2xl border border-sky-200/15 bg-[#040C1E]/85 p-5">
                    <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
                      <PlayCircle className="h-3.5 w-3.5" />
                      Polecane filmy (4–5 min)
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {result.videos.map((v) => (
                        <li key={v}>
                          <a
                            href="#filmy"
                            className="flex items-center justify-between gap-2 rounded-xl border border-sky-200/10 bg-white/[0.03] px-4 py-3 text-sm text-[#DCE7F9] transition hover:border-sky-300/30 hover:bg-sky-400/10"
                          >
                            <span>{v}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Official clinical non-diagnostic disclaimer required by program spec */}
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-sky-300/15 bg-[#040B1B]/90 px-4 py-3.5 text-xs sm:text-[13px] leading-relaxed text-[#94ABD0]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <p>
                <strong className="font-semibold text-sky-100">
                  Ważna informacja:
                </strong>{' '}
                Przewodnik kieruje wyłącznie do odpowiednich materiałów
                edukacyjnych na podstawie Twoich zainteresowań i preferencji —{' '}
                <span className="text-white">
                  nie stawia diagnozy i sam nie dobiera metod leczenia.
                </span>{' '}
                Dobór formy terapii zawsze odbywa się w bezpośrednim kontakcie ze
                specjalistą.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
