import React, { useEffect, useState } from 'react';
import { Clock, Play, UserCheck, X } from 'lucide-react';
import { Reveal } from './Reveal';

const VIDEOS = [
  {
    num: '01',
    title: 'Czym jest profesjonalna pomoc w depresji?',
    duration: '4 min',
    specialists: ['Psychiatra', 'Psycholog'],
    summary:
      'Wyjaśnienie, czym różni się profesjonalne wsparcie od zwykłej rozmowy, jak rozpoznaje się depresję u mężczyzn i dlaczego wczesna reakcja ma znaczenie.',
    takeaways: [
      'Rola psychiatry, psychologa i psychoterapeuty w procesie zdrowienia',
      'Najczęstsze objawy depresji u mężczyzn 25–59 lat',
      'Dlaczego leczenie to proces oparty na dowodach naukowych',
    ],
  },
  {
    num: '02',
    title: 'Czy każda terapia wygląda tak samo?',
    duration: '4 min',
    specialists: ['Psycholog', 'Terapeuta zajęciowy'],
    summary:
      'Przegląd różnych oblicz terapii — od psychoterapii rozmową po praktyczną terapię zajęciową i metody doświadczeniowe.',
    takeaways: [
      'Dlaczego brak jednego „sztywnego” modelu terapii jest dobrą wiadomością',
      'Jak różne podejścia odpowiadają na różne potrzeby i temperamenty',
      'Współpraca interdyscyplinarna w nowoczesnej psychiatrii',
    ],
  },
  {
    num: '03',
    title: 'Terapia poznawczo-behawioralna – jak wygląda praca nad myślami i zachowaniami?',
    duration: '5 min',
    specialists: ['Psycholog'],
    summary:
      'Konkretne omówienie przebiegu sesji CBT: związek między myślami, emocjami i działaniem oraz praktyczne narzędzia stosowane na co dzień.',
    takeaways: [
      'Struktura spotkań i wspólnie ustalane, mierzalne cele',
      'Rozpoznawanie automatycznych myśli podtrzymujących obniżony nastrój',
      'Aktywna rola pacjenta pomiędzy sesjami',
    ],
  },
  {
    num: '04',
    title: 'Terapia psychodynamiczna – na czym polega?',
    duration: '5 min',
    specialists: ['Psycholog'],
    summary:
      'Spokojne wyjaśnienie podejścia psychodynamicznego: jak nieuświadomione wzorce i wcześniejsze doświadczenia wpływają na dzisiejsze emocje i relacje.',
    takeaways: [
      'Czym charakteryzuje się rozmowa w nurcie psychodynamicznym',
      'Znaczenie bezpiecznej, stałej relacji terapeutycznej',
      'Dla kogo ten styl pracy bywa szczególnie pomocny',
    ],
  },
  {
    num: '05',
    title: 'Terapia interpersonalna i aktywizacja behawioralna',
    duration: '5 min',
    specialists: ['Psycholog'],
    summary:
      'Jak praca nad relacjami z bliskimi oraz stopniowe przywracanie wartościowych aktywności pomagają przerwać błędne koło wycofania.',
    takeaways: [
      'Wpływ zmian życiowych, ról i relacji na nastrój',
      'Zasada małych kroków w aktywizacji behawioralnej',
      'Odzyskiwanie poczucia sensu i energii mimo początkowego braku motywacji',
    ],
  },
  {
    num: '06',
    title: 'Terapia zajęciowa w psychiatrii',
    duration: '5 min',
    specialists: ['Terapeuta zajęciowy'],
    summary:
      'Terapeuta zajęciowy opowiada o tym, jak celowe działania i planowanie codzienności wspierają leczenie depresji i przywracają samodzielność.',
    takeaways: [
      'Czym zajmuje się terapeuta zajęciowy w zespole psychiatrycznym',
      'Odbudowa rutyny dnia, równowagi praca–odpoczynek i sprawczości',
      'Praktyczne przeniesienie efektów terapii na życie domowe i zawodowe',
    ],
  },
  {
    num: '07',
    title: 'Arteterapia, muzykoterapia i dramaterapia',
    duration: '4 min',
    specialists: ['Terapeuta zajęciowy'],
    summary:
      'Poznawanie metod twórczych i doświadczeniowych — jak obraz, dźwięk i praca z rolą pomagają rozładować napięcie bez konieczności „opowiadania o wszystkim słowami”.',
    takeaways: [
      'Obalamy mit: nie trzeba mieć żadnych zdolności artystycznych',
      'Jak muzyka i ekspresja twórcza regulują napięcie emocjonalne',
      'Bezpieczne doświadczenie w grupie i indywidualnie',
    ],
  },
  {
    num: '08',
    title: 'Terapia grupowa i grupy wsparcia – czym się różnią?',
    duration: '4 min',
    specialists: ['Psycholog'],
    summary:
      'Jasne rozróżnienie między terapią grupową prowadzoną przez psychoterapeutę a grupami wzajemnego wsparcia — oraz jak przełamać obawę przed mówieniem przy innych.',
    takeaways: [
      'Zasady poufności i bezpieczeństwa obowiązujące w grupie',
      'Dlaczego świadomość „nie jestem w tym sam” zmniejsza ciężar depresji',
      'Jak wygląda pierwszy udział w spotkaniu grupowym',
    ],
  },
  {
    num: '09',
    title: 'Rehabilitacja psychiatryczna i powrót do codziennego funkcjonowania',
    duration: '5 min',
    specialists: ['Psychiatra', 'Terapeuta zajęciowy'],
    summary:
      'Jak krok po kroku wrócić do stabilnej pracy, obowiązków rodzinnych i relacji społecznych po epizodzie depresyjnym, dbając o profilaktykę nawrotów.',
    takeaways: [
      'Czym jest rehabilitacja psychiatryczna i jakie daje możliwości',
      'Stopniowy powrót do aktywności zawodowej bez przeciążenia',
      'Budowanie długofalowych nawyków chroniących zdrowie psychiczne',
    ],
  },
  {
    num: '10',
    title: 'Jak rozpocząć korzystanie z profesjonalnej pomocy w województwie małopolskim?',
    duration: '5 min',
    specialists: ['Psychiatra', 'Psycholog', 'Terapeuta zajęciowy'],
    summary:
      'Praktyczny przewodnik po lokalnej ścieżce pomocy w Małopolsce: Centra Zdrowia Psychicznego, poradnie NFZ, brak skierowania do psychiatry oraz telefony wsparcia.',
    takeaways: [
      'Gdzie zadzwonić i jak zapisać się na pierwszą wizytę bez skierowania',
      'Jak działają Punkty Zgłoszeniowo-Koordynacyjne CZP w Małopolsce',
      'Jak przygotować się do pierwszego kontaktu ze specjalistą',
    ],
  },
];

const FILTERS = ['Wszystkie', 'Psychiatra', 'Psycholog', 'Terapeuta zajęciowy'];

export default function EducationalVideos() {
  const [selectedFilter, setSelectedFilter] = useState('Wszystkie');
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo]);

  const filteredVideos =
    selectedFilter === 'Wszystkie'
      ? VIDEOS
      : VIDEOS.filter((v) => v.specialists.includes(selectedFilter));

  return (
    <section
      id="filmy"
      className="relative bg-[#030816] py-24 sm:py-32 border-t border-sky-200/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
              Filmy edukacyjne · 10 odcinków (4–5 min)
            </p>
            <h2 className="mt-3 font-display text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.12] tracking-[-0.03em] text-white">
              Krótko, konkretnie i z udziałem specjalistów
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#A6B8D6]">
              Seria 10 krótkich materiałów wideo trwających 4–5 minut, w których
              <span className="text-white font-medium">
                {' '}
                psychiatra, psycholog oraz terapeuta zajęciowy{' '}
              </span>
              przystępnie wyjaśniają różne formy pomocy w depresji.
            </p>
          </div>

          {/* Specialist filter pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    active
                      ? 'bg-white text-[#040B1C] font-semibold'
                      : 'border border-sky-200/15 bg-white/[0.04] text-[#B4C6E3] hover:border-sky-300/35 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 10 Video Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filteredVideos.map((video, idx) => (
            <Reveal key={video.num} delay={(idx % 4) * 0.04}>
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group glass-card-subtle flex h-full w-full items-start gap-4 sm:gap-5 rounded-[20px] p-5 sm:p-6 text-left transition duration-200 hover:-translate-y-0.5 hover:border-sky-300/35 hover:bg-white/[0.06]"
              >
                {/* Play thumbnail badge */}
                <div className="relative flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-sky-300/25 bg-gradient-to-br from-blue-500/25 via-sky-500/10 to-[#06122A] text-sky-200 transition group-hover:border-sky-300/50 group-hover:text-white">
                  <Play className="h-5 w-5 fill-current translate-x-0.5" />
                  <span className="mt-0.5 font-mono text-[9px] text-sky-300/90">
                    #{video.num}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-200/15 bg-[#040C1E] px-2.5 py-0.5 font-mono text-[10px] text-sky-200">
                      <Clock className="h-3 w-3 text-sky-400" />
                      {video.duration}
                    </span>
                    {video.specialists.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200/90"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-2.5 font-display text-base sm:text-[17px] font-semibold leading-snug text-white group-hover:text-sky-100">
                    {video.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#9BB0D0]">
                    {video.summary}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Episode concept preview modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020612]/78 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="hero-enter glass-modal relative w-full max-w-xl overflow-hidden rounded-[26px] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Zamknij podgląd odcinka"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-300 transition hover:bg-white/[0.12] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Visual player placeholder banner */}
            <div className="relative overflow-hidden rounded-2xl border border-sky-200/15 bg-gradient-to-br from-[#0B1E44] via-[#06122B] to-[#030816] px-6 py-9 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-sky-300/35 bg-sky-400/15 text-sky-200">
                <Play className="h-6 w-6 fill-current translate-x-0.5" />
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">
                Odcinek {activeVideo.num} / 10 · {activeVideo.duration} · Podgląd koncepcji
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#8EA6CC]">
                <UserCheck className="h-3.5 w-3.5 text-sky-400" />
                Występują:
              </span>
              {activeVideo.specialists.map((spec) => (
                <span
                  key={spec}
                  className="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-0.5 text-xs font-medium text-sky-200"
                >
                  {spec}
                </span>
              ))}
            </div>

            <h3
              id="video-modal-title"
              className="mt-3 font-display text-xl sm:text-2xl font-bold leading-snug text-white"
            >
              {activeVideo.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#AEC0DD]">
              {activeVideo.summary}
            </p>

            <div className="mt-5 rounded-2xl border border-sky-200/12 bg-[#040C1E]/85 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">
                Kluczowe zagadnienia odcinka
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-[#D6E3F7]">
                {activeVideo.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#040B1C] transition hover:bg-sky-50"
              >
                Zamknij podgląd
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
