import React, { useState } from 'react';
import { Building2, Clock, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { ParallaxImage, Reveal } from './Reveal';

const HELPLINES = [
  {
    number: '800 70 2222',
    name: 'Centrum Wsparcia dla osób dorosłych w kryzysie psychicznym',
    hours: 'Całodobowo (24/7) · Bezpłatny · Poufny',
    note: 'Dyżurują psycholodzy oraz w wybranych godzinach lekarze psychiatrzy i prawnicy.',
  },
  {
    number: '116 123',
    name: 'Kryzysowy Telefon Zaufania dla dorosłych',
    hours: 'Bezpłatny · Poufny',
    note: 'Pierwsza rozmowa wspierająca i pomoc w znalezieniu odpowiedniej placówki.',
  },
  {
    number: '800 190 590',
    name: 'Telefoniczna Informacja Pacjenta NFZ',
    hours: 'Całodobowo (24/7) · Bezpłatny',
    note: 'Szybka informacja o najbliższym Centrum Zdrowia Psychicznego i poradniach NFZ w Małopolsce.',
  },
  {
    number: '22 484 88 01',
    name: 'Antydepresyjny Telefon Zaufania (Fundacja ITAKA)',
    hours: 'Dyżury specjalistów · Wsparcie w depresji',
    note: 'Pomoc dla osób doświadczających depresji oraz dla ich bliskich.',
  },
];

const PLACES = [
  {
    region: 'Kraków',
    type: 'Centrum Zdrowia Psychicznego (NFZ)',
    name: 'Szpital Kliniczny im. dr. Józefa Babińskiego w Krakowie — CZP i Poradnie',
    address: 'ul. dr. Józefa Babińskiego 29, Kraków (oraz Punkty Zgłoszeniowo-Koordynacyjne)',
    phone: '12 652 43 00',
    details:
      'Bezpłatna pomoc psychiatryczna, psychoterapeutyczna, terapia zajęciowa i oddziały dzienne w ramach NFZ. Do psychiatry oraz PZK nie jest wymagane skierowanie.',
  },
  {
    region: 'Kraków',
    type: 'Ośrodek kliniczny (NFZ)',
    name: 'Szpital Uniwersytecki w Krakowie — Oddział Kliniczny Psychiatrii Dorosłych',
    address: 'ul. Mikołaja Kopernika 21a, Kraków',
    phone: '12 424 87 00',
    details:
      'Konsultacje specjalistyczne, poradnia zdrowia psychicznego, psychoterapia i rehabilitacja psychiatryczna.',
  },
  {
    region: 'Tarnów i Nowy Sącz',
    type: 'Centra Zdrowia Psychicznego i Poradnie (NFZ)',
    name: 'Punkty Zgłoszeniowo-Koordynacyjne CZP — subregion tarnowski i sądecki',
    address: 'Tarnów · Nowy Sącz · Gorlice · Limanowa (sieć placówek NFZ)',
    phone: '800 190 590',
    details:
      'Bezpłatna pierwsza konsultacja ze specjalistą bez skierowania — ustalenie indywidualnego planu wsparcia (poradnia, oddział dzienny, zespół leczenia środowiskowego).',
  },
  {
    region: 'Cała Małopolska',
    type: 'Poradnie Zdrowia Psychicznego (PZP)',
    name: 'Lokalne Poradnie Zdrowia Psychicznego w powiatach Małopolski',
    address: 'm.in. Chrzanów · Oświęcim · Bochnia · Wieliczka · Myślenice · Nowy Targ · Wadowice',
    phone: '800 190 590',
    details:
      'Wizyta u lekarza psychiatry w ramach NFZ nie wymaga skierowania. Skierowanie na bezpłatną psychoterapię może wystawić psychiatra lub lekarz rodzinny (POZ).',
  },
];

const REGION_FILTERS = ['Wszystkie', 'Kraków', 'Tarnów i Nowy Sącz', 'Cała Małopolska'];

export default function MalopolskaDirectory() {
  const [regionFilter, setRegionFilter] = useState('Wszystkie');

  const visiblePlaces =
    regionFilter === 'Wszystkie'
      ? PLACES
      : PLACES.filter((p) => p.region === regionFilter);

  return (
    <section
      id="informator"
      className="relative bg-gradient-to-b from-[#040B1B] to-[#061127] py-24 sm:py-32 border-t border-sky-200/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Top split with Małopolska landscape visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
              Informator o dostępnych formach pomocy
            </p>
            <h2 className="mt-3 font-display text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.12] tracking-[-0.03em] text-white">
              Placówki i numery kontaktowe w województwie małopolskim
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#A6B8D6]">
              Zebraliśmy sprawdzone, bezpłatne ścieżki wsparcia dostępne na
              terenie Małopolski oraz ogólnopolskie linie pomocowe. Pamiętaj: do
              lekarza psychiatry oraz do Punktu Zgłoszeniowo-Koordynacyjnego
              Centrum Zdrowia Psychicznego{' '}
              <span className="font-medium text-white">
                nie potrzebujesz skierowania.
              </span>
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs text-sky-200">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/20 bg-sky-400/10 px-3.5 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
                Bez skierowania do psychiatry i CZP
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/20 bg-sky-400/10 px-3.5 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-sky-300" />
                Kraków i powiaty Małopolski
              </span>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <ParallaxImage
              src="/images/malopolska-dawn.jpg"
              alt="Poranna panorama Małopolski"
              badge="Województwo Małopolskie"
              caption="Dostępna pomoc blisko miejsca zamieszkania"
              aspectClass="aspect-[16/10]"
            />
          </div>
        </div>

        {/* Immediate free helplines strip */}
        <div className="mt-16">
          <Reveal>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Bezpłatne numery wsparcia i informacji
            </h3>
            <p className="mt-1.5 text-sm text-[#94ABD0]">
              W sytuacji nagłego zagrożenia życia lub zdrowia zawsze dzwoń pod
              numer alarmowy <strong className="text-white">112</strong>.
            </p>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HELPLINES.map((line, idx) => (
              <Reveal key={line.number} delay={idx * 0.05}>
                <div className="glass-panel flex h-full flex-col justify-between rounded-[20px] p-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-300/25 bg-sky-400/15 text-sky-300">
                        <PhoneCall className="h-4 w-4" />
                      </span>
                      <a
                        href={`tel:${line.number.replace(/\s+/g, '')}`}
                        className="font-mono text-xl font-bold tracking-tight text-white hover:text-sky-200 transition"
                      >
                        {line.number}
                      </a>
                    </div>
                    <h4 className="mt-4 font-display text-sm font-semibold leading-snug text-white">
                      {line.name}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#9DB1D1]">
                      {line.note}
                    </p>
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 border-t border-sky-200/10 pt-3 font-mono text-[10px] text-sky-300/90">
                    <Clock className="h-3 w-3 shrink-0" />
                    <span>{line.hours}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Regional Małopolska facilities directory */}
        <div className="mt-16">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Placówki i punkty pierwszego kontaktu w Małopolsce
              </h3>
              <p className="mt-1.5 text-sm text-[#94ABD0]">
                Filtruj według obszaru województwa małopolskiego.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {REGION_FILTERS.map((region) => {
                const active = regionFilter === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setRegionFilter(region)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      active
                        ? 'bg-white text-[#040B1C] font-semibold'
                        : 'border border-sky-200/15 bg-white/[0.04] text-[#B4C6E3] hover:border-sky-300/35 hover:text-white'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {visiblePlaces.map((place, idx) => (
              <Reveal key={place.name} delay={idx * 0.05}>
                <div className="glass-card-subtle flex h-full flex-col justify-between rounded-[22px] p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-sky-200">
                        <Building2 className="h-3 w-3" />
                        {place.type}
                      </span>
                      <span className="font-mono text-xs text-[#7D95BC]">
                        {place.region}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                      {place.name}
                    </h4>

                    <p className="mt-2 flex items-start gap-2 text-xs text-sky-200/90">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                      <span>{place.address}</span>
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#A3B6D4]">
                      {place.details}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
                    <span className="text-[#859DC2]">Kontakt / informacja:</span>
                    <a
                      href={`tel:${place.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-sky-300 hover:text-white transition"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>{place.phone}</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
