import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Compass,
  HeartHandshake,
  MapPin,
  Palette,
  Stethoscope,
  Users,
} from 'lucide-react';
import { ParallaxImage, Reveal } from './Reveal';
import CreatorsSection from './CreatorsSection';

const KEY_FIGURES = [
  {
    value: '0 zł',
    label: 'Bezpłatnie i bez logowania',
    desc: 'Ogólnodostępna platforma na komputer, tablet i telefon — bez konta i bez podawania danych osobowych.',
  },
  {
    value: '6 działów',
    label: 'Kompleksowa wiedza o terapii',
    desc: 'Przebieg form terapii, ich cele, charakter pracy, rola pacjenta i wsparcie dla bliskich — plus osobny Informator dla Małopolski.',
  },
  {
    value: '10 filmów',
    label: 'Krótkie materiały (4–5 min)',
    desc: 'Rzetelne nagrania z udziałem psychiatry, psychologa oraz terapeuty zajęciowego.',
  },
];

export const EDUCATIONAL_MODULES = [
  {
    id: 'psychoterapia',
    num: '01',
    icon: Brain,
    title: 'Psychoterapia i jej główne podejścia',
    shortTitle: 'Psychoterapia i podejścia',
    summary:
      'Przejrzyste wprowadzenie w najpopularniejsze nurty terapeutyczne stosowane w leczeniu depresji — bez żargonu i niejasności.',
    goal: 'Zrozumienie mechanizmów obniżonego nastroju, zmiana obciążających schematów myślenia i odbudowa równowagi emocjonalnej.',
    workStyle:
      'Regularne, poufne spotkania indywidualne (poznawczo-behawioralne, psychodynamiczne, interpersonalne lub aktywizacja behawioralna).',
    patientRole:
      'Aktywny partner w rozmowie: wspólne ustalanie celów, obserwacja codziennych reakcji i wdrażanie nowych strategii między sesjami.',
    highlights: [
      'Terapia poznawczo-behawioralna (CBT) — konkretna praca nad myślami i nawykami',
      'Podejście psychodynamiczne — głębsze rozumienie źródeł trudności',
      'Terapia interpersonalna i aktywizacja behawioralna — relacje i stopniowe odzyskiwanie energii',
    ],
  },
  {
    id: 'terapia-zajeciowa',
    num: '02',
    icon: Compass,
    title: 'Terapia zajęciowa w psychiatrii',
    shortTitle: 'Terapia zajęciowa',
    summary:
      'Praktyczne wsparcie ukierunkowane na odzyskanie sprawczości, codziennej struktury dnia, samodzielności i satysfakcji z działania.',
    goal: 'Odbudowa codziennego funkcjonowania w domu, pracy i czasie wolnym mimo przewlekłego zmęczenia czy utraty motywacji.',
    workStyle:
      'Ukierunkowana praca poprzez celowe aktywności, planowanie rytmu dnia, zarządzanie energią i stopniowy powrót do ważnych ról życiowych.',
    patientRole:
      'Współtwórca własnego planu dnia — wybór realnych, sensownych kroków dopasowanych do aktualnych możliwości i zainteresowań.',
    highlights: [
      'Odbudowa stabilnej rutyny snu, obowiązków i regeneracji',
      'Praktyczne metody radzenia sobie z przeciążeniem w pracy i życiu rodzinnym',
      'Wzmacnianie poczucia sprawczości poprzez konkretne, mierzalne działania',
    ],
  },
  {
    id: 'metody-tworcze',
    num: '03',
    icon: Palette,
    title: 'Metody twórcze i doświadczeniowe',
    shortTitle: 'Metody twórcze',
    summary:
      'Formy terapii, które nie wymagają perfekcyjnego nazywania emocji słowami — wykorzystują obraz, dźwięk, ruch i doświadczenie.',
    goal: 'Bezpieczne rozładowanie napięcia, lepszy kontakt ze swoimi emocjami i odkrycie alternatywnych sposobów wyrażania siebie.',
    workStyle:
      'Arteterapia, muzykoterapia oraz dramaterapia prowadzone przez przygotowanych specjalistów — bez oceniania talentu artystycznego.',
    patientRole:
      'Uczestnik otwarty na doświadczenie; liczy się sam proces i ulga w napięciu, a nie efekt estetyczny.',
    highlights: [
      'Arteterapia — praca z obrazem, formą i metaforą bez presji werbalizacji',
      'Muzykoterapia — regulacja napięcia, rytm, wyciszenie i praca z dźwiękiem',
      'Dramaterapia — bezpieczne ćwiczenie ról, granic i codziennych sytuacji',
    ],
  },
  {
    id: 'terapia-grupowa',
    num: '04',
    icon: Users,
    title: 'Terapia grupowa i rehabilitacja psychiatryczna',
    shortTitle: 'Grupa i rehabilitacja',
    summary:
      'Wyjaśnienie, czym różni się psychoterapia grupowa od grup wsparcia oraz jak wygląda proces rehabilitacji psychiatrycznej.',
    goal: 'Przełamanie poczucia izolacji, wymiana realnych doświadczeń i bezpieczny powrót do pełnego funkcjonowania społecznego i zawodowego.',
    workStyle:
      'Ustrukturyzowane spotkania w kameralnej grupie prowadzonej przez terapeutów lub kompleksowe programy rehabilitacji dziennej.',
    patientRole:
      'Udział na własnych zasadach — możliwość słuchania, dzielenia się perspektywą i ćwiczenia relacji w życzliwym otoczeniu.',
    highlights: [
      'Terapia grupowa (prowadzona klinicznie) vs. grupy wsparcia (wzajemna solidarność)',
      'Zobaczenie, że inni mężczyźni w wieku 25–59 lat mierzą się z podobnymi barierami',
      'Rehabilitacja psychiatryczna jako pomost do stabilnej aktywności zawodowej',
    ],
  },
  {
    id: 'pierwszy-kontakt',
    num: '05',
    icon: Stethoscope,
    title: 'Pierwszy kontakt ze specjalistą',
    shortTitle: 'Pierwszy kontakt',
    summary:
      'Krok po kroku o tym, czego spodziewać się przed i w trakcie pierwszej wizyty u psychiatry, psychologa lub psychoterapeuty.',
    goal: 'Zdjęcie lęku przed nieznanym i pokazanie, że pierwsza rozmowa to spokojne rozpoznanie sytuacji, a nie ocenianie ani etykietowanie.',
    workStyle:
      'Rozmowa wstępna (stacjonarna lub online) dotycząca objawów, codziennego funkcjonowania oraz dostępnych, dopasowanych możliwości wsparcia.',
    patientRole:
      'Nie trzeba przygotowywać „idealnej historii” — wystarczy opowiedzieć własnymi słowami o tym, co ostatnio ciąży najbardziej.',
    highlights: [
      'Do psychiatry na NFZ nie jest potrzebne skierowanie od lekarza rodzinnego',
      'Pełna tajemnica zawodowa — brak powiadamiania pracodawcy czy otoczenia',
      'Jasne wyjaśnienie różnic między psychiatrą, psychologiem, psychoterapeutą i terapeutą zajęciowym',
    ],
  },
  {
    id: 'dla-bliskich',
    num: '06',
    icon: HeartHandshake,
    title: 'Materiały dla bliskich osób doświadczających depresji',
    shortTitle: 'Dla bliskich',
    summary:
      'Praktyczne wskazówki dla partnerek, rodzin i przyjaciół: jak rozpoznać sygnały depresji u mężczyzn i jak mądrze towarzyszyć.',
    goal: 'Wzmocnienie wspierającego otoczenia wokół mężczyzny w kryzysie oraz zadbanie o granice i siły samych bliskich.',
    workStyle:
      'Przystępne poradniki komunikacji — co pomaga w rozmowie, a jakie słowa (choć wypowiadane w dobrej wierze) potrafią zamykać na pomoc.',
    patientRole:
      'Bliski nie zastępuje specjalisty, lecz może być bezpiecznym pomostem ułatwiającym wykonanie pierwszego kroku.',
    highlights: [
      'Jak rozmawiać bez presji i bez rad typu „weź się w garść”',
      'Rozpoznawanie męskich masek depresji: drażliwości, pracoholizmu, wycofania',
      'Jak dbać o własne zasoby psychiczne, wspierając bliską osobę',
    ],
  },
];

const VISUAL_BANDS = [
  {
    index: '01',
    kicker: 'Psychoterapia i pierwszy kontakt',
    title: 'Rozmowa oparta na faktach, dyskrecji i Twoim tempie',
    description:
      'W materiałach edukacyjnych pokazujemy krok po kroku, jak pracują poszczególne nurty psychoterapii oraz jak wygląda pierwsza wizyta u specjalisty — dzięki temu znika lęk przed tym, co nieznane.',
    points: [
      'Przejrzyste porównanie nurtów: CBT, psychodynamiczny, interpersonalny',
      'Jasne zasady poufności i tajemnicy zawodowej od pierwszego spotkania',
      'Konkretna wiedza, jak przygotować się do rozmowy wstępnej',
    ],
    image: '/images/therapy-dialogue.jpg',
    imageAlt: 'Mężczyzna podczas spokojnej rozmowy ze specjalistą',
    badge: 'Psychoterapia · Pierwszy kontakt',
    caption: 'Partnerski dialog bez oceniania i zbędnego żargonu',
    flip: false,
  },
  {
    index: '02',
    kicker: 'Terapia zajęciowa i metody doświadczeniowe',
    title: 'Powrót do rytmu dnia i sprawczości poprzez działanie',
    description:
      'Terapia to nie tylko rozmowa przy biurku. Terapia zajęciowa w psychiatrii oraz metody twórcze i doświadczeniowe (arteterapia, muzykoterapia, dramaterapia) pomagają odzyskać energię, strukturę dnia i realny wpływ na codzienność.',
    points: [
      'Terapia zajęciowa wspierająca codzienne obowiązki, sen i powrót do pracy',
      'Metody twórcze i doświadczeniowe dla osób, którym trudno zacząć od słów',
      'Rehabilitacja psychiatryczna i wsparcie grupowe wzmacniające samodzielność',
    ],
    image: '/images/therapy-routine.jpg',
    imageAlt: 'Spokojny rytuał poranny przy biurku — odbudowa równowagi dnia',
    badge: 'Terapia zajęciowa · Metody twórcze',
    caption: 'Odbudowa codziennej równowagi w swoim rytmie',
    flip: true,
  },
];

export default function EducationalModules({ activeModuleId, onSelectModule }) {
  const [internalId, setInternalId] = useState(EDUCATIONAL_MODULES[0].id);
  const selectedId = activeModuleId || internalId;
  const setSelectedId = onSelectModule || setInternalId;

  const activeModule =
    EDUCATIONAL_MODULES.find((m) => m.id === selectedId) ||
    EDUCATIONAL_MODULES[0];
  const ActiveIcon = activeModule.icon;

  return (
    <section
      id="o-programie"
      className="relative bg-[#030816] py-20 sm:py-28 border-t border-sky-200/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Platform overview header */}
        <Reveal className="mx-auto max-w-[800px] text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
            Platforma edukacyjna · O programie
          </p>
          <h2 className="mt-4 font-display text-[clamp(30px,4.5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
            Rzetelna wiedza o terapii —{' '}
            <span className="text-gradient-aurora">
              otwarta, bezpłatna i bez barier.
            </span>
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.68] text-[#A6B8D6]">
            Platforma nie wymaga logowania ani podawania danych osobowych.
            Wszystkie materiały zostały zaprojektowane tak, aby jasno przedstawić
            przebieg poszczególnych form terapii, ich cele, charakter pracy oraz
            rolę pacjenta — na komputerze, tablecie i telefonie.
          </p>
        </Reveal>

        {/* Joined 3-column Hairline Bento Strip */}
        <Reveal delay={0.08} className="mt-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] overflow-hidden rounded-[22px] bg-sky-200/15 border border-sky-200/15 shadow-glass">
            {KEY_FIGURES.map((item) => (
              <div
                key={item.label}
                className="bg-[#061024] px-7 py-8 sm:px-9 sm:py-10 flex flex-col justify-between"
              >
                <div>
                  <span className="block whitespace-nowrap font-display text-[clamp(34px,3.8vw,52px)] font-extrabold leading-none tracking-[-0.04em] tabular-nums text-gradient-silver">
                    {item.value}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {item.label}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#95AACB]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Creators showcase right between Bento stats and 6 educational modules */}
        <CreatorsSection />

        {/* 6 Głównych Działów — Interactive Module Explorer */}
        <div id="dzialy" className="scroll-mt-20 mt-20 sm:mt-24 pt-16 sm:pt-20 border-t border-sky-200/10">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
                Główne działy edukacyjne (01–06)
              </p>
              <h3 className="mt-3 font-display text-[clamp(26px,3.8vw,42px)] font-bold leading-[1.14] tracking-[-0.025em] text-white">
                Poznaj przebieg, cel i rolę pacjenta w każdej formie wsparcia
              </h3>
            </div>
            <p className="max-w-sm text-sm text-[#8CA3C7]">
              Wybierz jeden z 6 działów edukacyjnych, aby zobaczyć szczegóły
              zakresu tematycznego. Informator placówek znajdziesz w osobnej
              sekcji poniżej.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left selector list of all 7 modules */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              {EDUCATIONAL_MODULES.map((mod) => {
                const Icon = mod.icon;
                const isSelected = mod.id === activeModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedId(mod.id)}
                    className={`group flex w-full items-center gap-3.5 rounded-[16px] border px-4 py-3.5 text-left transition duration-200 ${
                      isSelected
                        ? 'border-sky-400/45 bg-gradient-to-r from-blue-500/20 via-sky-500/10 to-[#081530] text-white'
                        : 'border-sky-200/10 bg-[#050E21]/80 text-[#AFC2DF] hover:border-sky-300/25 hover:bg-[#081633] hover:text-white'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                        isSelected
                          ? 'border-sky-300/35 bg-sky-400/20 text-sky-200'
                          : 'border-sky-200/10 bg-white/[0.04] text-[#8EA6CC] group-hover:text-sky-200'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300/80">
                        Dział {mod.num}
                      </span>
                      <span className="block text-sm font-semibold leading-snug">
                        {mod.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isSelected
                          ? 'text-sky-300 translate-x-0.5'
                          : 'text-[#5D759C] opacity-60 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}

              {/* Separate link card pointing to the standalone Informator section */}
              <a
                href="#informator"
                className="group mt-2 flex w-full items-center gap-3.5 rounded-[16px] border border-sky-300/25 bg-[#07152F]/90 px-4 py-3.5 text-left transition duration-200 hover:border-sky-300/45 hover:bg-[#0B1F44]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/15 text-sky-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300">
                    Osobna sekcja · Małopolska
                  </span>
                  <span className="block text-sm font-semibold leading-snug text-white">
                    Informator placówek i telefonów pomocy
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-sky-300 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Right rich glass detail panel */}
            <div className="lg:col-span-7 glass-panel rounded-[24px] p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/15 text-sky-200">
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
                      Dział edukacyjny {activeModule.num} / 06
                    </span>
                    <span className="text-xs text-[#8FA5C8]">
                      Dostęp bez logowania · Treść edukacyjna
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-200">
                  <BookOpen className="h-3.5 w-3.5" />
                  Materiał otwarty
                </span>
              </div>

              <h4 className="mt-6 font-display text-2xl sm:text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                {activeModule.title}
              </h4>

              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#B6C8E4]">
                {activeModule.summary}
              </p>

              {/* Structured 3-card breakdown: Cel / Charakter pracy / Rola pacjenta */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl border border-sky-200/12 bg-[#040C1E]/80 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">
                    Cel terapii
                  </p>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#C7D7F0]">
                    {activeModule.goal}
                  </p>
                </div>
                <div className="rounded-2xl border border-sky-200/12 bg-[#040C1E]/80 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">
                    Charakter pracy
                  </p>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#C7D7F0]">
                    {activeModule.workStyle}
                  </p>
                </div>
                <div className="rounded-2xl border border-sky-200/12 bg-[#040C1E]/80 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">
                    Rola pacjenta
                  </p>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#C7D7F0]">
                    {activeModule.patientRole}
                  </p>
                </div>
              </div>

              {/* Key topics covered */}
              <div className="mt-7 border-t border-sky-200/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8DA5CC]">
                  Co znajdziesz w tym dziale:
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {activeModule.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#DCE7F9]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-sky-300/25 bg-sky-400/15 text-sky-300">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  {activeModule.ctaHref ? (
                    <a
                      href={activeModule.ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#040B1C] transition hover:bg-sky-50"
                    >
                      <span>{activeModule.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <a
                      href="#filmy"
                      className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-400/10 px-5 py-2.5 text-xs sm:text-sm font-medium text-sky-100 transition hover:bg-sky-400/20"
                    >
                      <span>Zobacz powiązane filmy edukacyjne</span>
                      <ArrowRight className="h-4 w-4 text-sky-300" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 2 Visual Editorial Bands preserving the Apple-style rhythm */}
        <div className="mt-20 sm:mt-28 divide-y divide-sky-200/10 border-t border-sky-200/10">
          {VISUAL_BANDS.map((band) => (
            <div
              key={band.index}
              className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14 py-14 sm:py-20 last:pb-0"
            >
              <Reveal
                className={`lg:col-span-5 ${
                  band.flip ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium text-sky-300 bg-sky-400/10 border border-sky-300/20 rounded-md px-2.5 py-1">
                    {band.index}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#8EA6CC]">
                    {band.kicker}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[clamp(26px,3vw,36px)] font-bold leading-[1.18] tracking-[-0.025em] text-white">
                  {band.title}
                </h3>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#A7B9D6]">
                  {band.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {band.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#D7E4F8]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-sky-300 border border-sky-300/25">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <div
                className={`lg:col-span-7 ${
                  band.flip ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <ParallaxImage
                  src={band.image}
                  alt={band.imageAlt}
                  badge={band.badge}
                  caption={band.caption}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
