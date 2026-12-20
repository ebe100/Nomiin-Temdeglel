import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BookArtwork } from '../components/BookArtwork';
import { DetailedAnalysisSection } from '../components/DetailedAnalysisSection';
import { ReadingNotesSection } from '../components/ReadingNotesSection';
import {
  ASSETS,
  EQ_CRITICAL_BALANCE,
  EQ_DEEP_ANALYSIS,
  EQ_DOSSIER,
  EQ_PILLARS,
  EQ_SCENARIOS,
} from '../data/books';
import type { PageRoute, ReadingNote } from '../types/book';

interface EmotionalIntelligencePageProps {
  notes: ReadingNote[];
  onAddNote: (note: ReadingNote) => void;
  onDeleteNote: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function EmotionalIntelligencePage({
  notes,
  onAddNote,
  onDeleteNote,
  onNavigate,
}: EmotionalIntelligencePageProps) {
  const [activePillarId, setActivePillarId] = useState(EQ_PILLARS[0].id);
  const activePillar =
    EQ_PILLARS.find((p) => p.id === activePillarId) ?? EQ_PILLARS[0];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
      <div className="mb-8 flex items-center justify-start">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] transition-colors hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Нүүр хуудас руу буцах</span>
        </button>
      </div>

      {/* Header & Archival Dossier */}
      <section className="grid grid-cols-1 items-start gap-10 border-b border-[#D6D0C4] pb-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="aspect-[3/4] w-full overflow-hidden border border-[#D6D0C4] bg-[#E6EDF5]">
            <BookArtwork
              src={ASSETS.eqCover}
              alt="Сэтгэл Хөдлөлийн Чадамж номын зураг — тэнцвэртэй долгион ба хөх шаазан нум"
              fallbackTitle="Сэтгэл Хөдлөлийн Чадамж"
              tone="lapis"
            />
          </div>
          <p className="mt-2.5 text-xs font-serif italic text-[#78716C]">
            Зураг 3 — Сэтгэл хөдлөлийн тэнцвэр ба бусдыг ойлгох долгионы бэлгэдэл
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-[#1D4E89]">
            02 · Даниел Гоулман · Сэтгэл судлал
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#1C1917] sm:text-5xl">
            Сэтгэл Хөдлөлийн Чадамж
          </h1>
          <p className="drop-cap mt-6 max-w-2xl text-[16px] leading-[1.82] text-[#292524]">
            Сэтгэл судлаач, шинжлэх ухааны сэтгүүлч Даниел Гоулман хүний амьдралын
            амжилт, харилцааны чанар, эрүүл мэндэд оюуны коэффициент (IQ) дангаараа
            хангалтгүй болохыг нотолсон. Өөрийн болон бусдын сэтгэл хөдлөлийг
            таньж, удирдаж, эмпати гаргах чадварыг хөгжүүлэх боломжтой гэдэг нь
            энэ номын хамгийн итгэл төрүүлсэн гол санаа юм.
          </p>

          <dl className="mt-10 divide-y divide-[#D6D0C4] border-y border-[#D6D0C4]">
            {EQ_DOSSIER.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
              >
                <dt className="text-xs font-medium text-[#78716C]">
                  {item.label}
                </dt>
                <dd className="text-sm font-medium text-[#1C1917] sm:col-span-2">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Interactive 5 Pillars of EQ */}
      <section aria-labelledby="pillars-heading" className="mt-16">
        <p className="text-xs font-medium tracking-wide text-[#78716C]">
          Интерактив бүтэц · Сонгож дэлгэрэнгүй үзнэ үү
        </p>
        <h2
          id="pillars-heading"
          className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]"
        >
          Сэтгэл хөдлөлийн чадамжийн 5 тулгуур багана
        </h2>

        <div
          role="tablist"
          aria-label="EQ-ийн 5 тулгуур"
          className="mt-8 grid grid-cols-1 gap-2 border-b border-[#D6D0C4] pb-6 sm:grid-cols-2 lg:grid-cols-5"
        >
          {EQ_PILLARS.map((pillar) => {
            const active = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePillarId(pillar.id)}
                className={`flex flex-col items-start border px-4 py-3.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89] ${
                  active
                    ? 'border-[#1D4E89] bg-[#1D4E89] text-[#FCFBF8]'
                    : 'border-[#D6D0C4] bg-[#FCFBF8] text-[#1C1917] hover:bg-[#E6EDF5]/60'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? 'text-[#DCE8F5]' : 'text-[#78716C]'
                  }`}
                >
                  {pillar.index}
                </span>
                <span className="mt-1 text-sm font-semibold">{pillar.name}</span>
                <span
                  className={`mt-0.5 text-[11px] ${
                    active ? 'text-[#DCE8F5]' : 'text-[#78716C]'
                  }`}
                >
                  {pillar.englishName}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="mt-8 grid grid-cols-1 gap-8 border border-[#D6D0C4] bg-[#FCFBF8] p-7 lg:grid-cols-12 lg:p-10"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#1D4E89] tabular-nums">
              {activePillar.index} · {activePillar.englishName}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#1C1917]">
              {activePillar.name}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#292524]">
              {activePillar.summary}
            </p>
            <p className="mt-5 pt-4 border-t border-[#E6E1D7] text-sm leading-relaxed text-[#57534E]">
              <strong className="font-semibold text-[#1C1917]">
                Тархины механизм:
              </strong>{' '}
              {activePillar.brainLink}
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6 lg:border-l lg:border-[#D6D0C4] lg:pl-8">
            <div>
              <p className="text-xs font-semibold text-[#1D4E89]">
                Оюутны амьдралд тохиолдох жишээ
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#44403C]">
                {activePillar.studentScenario}
              </p>
            </div>
            <div className="border-t border-[#E6E1D7] pt-4">
              <p className="text-xs font-semibold text-[#1C1917]">
                Өдөр тутмын дадал
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#44403C]">
                {activePillar.practiceTip}
              </p>
            </div>
            <div className="border-t border-[#E6E1D7] pt-4">
              <p className="text-xs font-semibold text-[#57534E]">
                Энэ чадвар сул үед гарах эрсдэл
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#44403C]">
                {activePillar.riskWhenLow}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Neural Pathway SVG Diagram */}
      <section
        aria-labelledby="brain-heading"
        className="mt-20 border-t border-[#D6D0C4] pt-14"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#78716C]">
              Тархи судлалын үндэс
            </p>
            <h2
              id="brain-heading"
              className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]"
            >
              Түргэн хариу үйлдэл ба ухаалаг тунгаалт
            </h2>
            <p className="mt-4 text-[15px] leading-[1.78] text-[#44403C]">
              Аюул эсвэл хүчтэй сэтгэл хөдлөлийн дохио ирэхэд тархинд хоёр зам
              ажилладаг. Богино зам нь амигдала руу шууд очиж уур, айдсаар огцом
              хариулдаг бол урт зам нь духны бор гадаргаар дамжин бодлоготой
              шийдвэр гаргах боломж олгодог.
            </p>
            <p className="mt-3 text-sm text-[#57534E]">
              Зогсож амьсгал авах хэдхэн секунд нь урт замыг гүйцэхэд хангалттай
              хугацаа олгодог.
            </p>
          </div>

          <div className="border border-[#D6D0C4] bg-[#FCFBF8] p-5 lg:col-span-7 lg:p-6">
            <svg
              viewBox="0 0 640 240"
              role="img"
              aria-label="Сэтгэл хөдлөлийн дохио тархиар дамжих хоёр зам: Амигдалагийн богино зам ба Духны бор гадаргын урт зам"
              className="h-auto w-full"
            >
              {/* Fast path (top) */}
              <path
                d="M 110 120 Q 250 38 415 58"
                fill="none"
                stroke="#8A4F1E"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              {/* Slow conscious path (bottom) */}
              <path
                d="M 110 120 Q 210 198 320 190 Q 430 182 470 120"
                fill="none"
                stroke="#1D4E89"
                strokeWidth="2.5"
              />
              <path
                d="M 415 62 L 470 112"
                fill="none"
                stroke="#8A4F1E"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Stimulus Node */}
              <rect
                x="18"
                y="94"
                width="120"
                height="52"
                fill="#EFECE5"
                stroke="#1C1917"
                strokeWidth="1.2"
              />
              <text
                x="78"
                y="116"
                textAnchor="middle"
                fill="#1C1917"
                fontSize="12"
                fontWeight="600"
              >
                Цочрол / Үйл явдал
              </text>
              <text
                x="78"
                y="133"
                textAnchor="middle"
                fill="#57534E"
                fontSize="10"
              >
                Харах, сонсох дохио
              </text>

              {/* Amygdala Node */}
              <rect
                x="300"
                y="32"
                width="145"
                height="54"
                fill="#F3EAE0"
                stroke="#8A4F1E"
                strokeWidth="1.4"
              />
              <text
                x="372"
                y="55"
                textAnchor="middle"
                fill="#8A4F1E"
                fontSize="12"
                fontWeight="600"
              >
                Амигдала (Хурдан зам)
              </text>
              <text
                x="372"
                y="72"
                textAnchor="middle"
                fill="#5C3414"
                fontSize="10"
              >
                Айдас, уур · Огцом хариу
              </text>

              {/* Prefrontal Cortex Node */}
              <rect
                x="230"
                y="156"
                width="180"
                height="56"
                fill="#E6EDF5"
                stroke="#1D4E89"
                strokeWidth="1.4"
              />
              <text
                x="320"
                y="179"
                textAnchor="middle"
                fill="#1D4E89"
                fontSize="12"
                fontWeight="600"
              >
                Духны бор гадарга (Урт зам)
              </text>
              <text
                x="320"
                y="196"
                textAnchor="middle"
                fill="#153966"
                fontSize="10"
              >
                Шинжилж, тайван сонголт хийнэ
              </text>

              {/* Decision Node */}
              <rect
                x="468"
                y="94"
                width="154"
                height="52"
                fill="#1C1917"
              />
              <text
                x="545"
                y="116"
                textAnchor="middle"
                fill="#FCFBF8"
                fontSize="12"
                fontWeight="600"
              >
                Гаргах үйлдэл
              </text>
              <text
                x="545"
                y="133"
                textAnchor="middle"
                fill="#D6D0C4"
                fontSize="10"
              >
                Эсвэл түр азнах мөч
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Detailed Analysis Section */}
      <DetailedAnalysisSection
        sectionId="eq-analysis"
        eyebrow="Нарийвчилсан шинжилгээ"
        title="Онолын үндэс, танин мэдэхүй ба шүүмжлэлт үнэлгээ"
        description="Даниел Гоулманы «Сэтгэл Хөдлөлийн Чадамж» номын судалгааны суурь, сэтгэл хөдлөлийн танин мэдэхүйд үзүүлэх нөлөө болон шинжлэх ухааны давуу тал, хязгаарлалтыг тэнцвэртэй задалж үзье."
        dimensions={EQ_DEEP_ANALYSIS}
        criticalBalance={EQ_CRITICAL_BALANCE}
        accentTone="lapis"
      />

      {/* Practical Student Scenarios */}
      <section aria-labelledby="scenarios-heading" className="mt-20 mb-16">
        <p className="text-xs font-medium tracking-wide text-[#78716C]">
          Өдөр тутмын хэрэглээний жишээ
        </p>
        <h2
          id="scenarios-heading"
          className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]"
        >
          Оюутны өдөр тутмын жишээнүүд
        </h2>

        <div className="mt-8 overflow-x-auto border border-[#D6D0C4] bg-[#FCFBF8]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#D6D0C4] bg-[#EFECE5]/70 text-xs font-semibold text-[#1C1917]">
                <th className="w-1/4 px-5 py-3.5">Нөхцөл байдал</th>
                <th className="w-[37.5%] px-5 py-3.5">Эмоцид хөтлөгдөх үед</th>
                <th className="w-[37.5%] px-5 py-3.5 text-[#1D4E89]">
                  EQ-ээр удирдах үед
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6D0C4] text-sm leading-relaxed">
              {EQ_SCENARIOS.map((row) => (
                <tr key={row.title}>
                  <td className="px-5 py-4 font-serif text-base font-medium text-[#1C1917]">
                    {row.title}
                  </td>
                  <td className="px-5 py-4 text-[#57534E]">{row.lowEq}</td>
                  <td className="px-5 py-4 text-[#1C1917]">{row.highEq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ReadingNotesSection
        bookId="eq"
        bookTitle="Сэтгэл Хөдлөлийн Чадамж"
        accentTone="lapis"
        notes={notes}
        onAddNote={onAddNote}
        onDeleteNote={onDeleteNote}
      />
    </div>
  );
}
