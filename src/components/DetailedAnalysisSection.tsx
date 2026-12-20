import { useState } from 'react';
import type {
  BookCriticalBalance,
  DetailedAnalysisDimension,
  SymbolMotif,
} from '../types/book';

interface DetailedAnalysisSectionProps {
  sectionId: string;
  eyebrow: string;
  title: string;
  description: string;
  dimensions: DetailedAnalysisDimension[];
  symbols?: SymbolMotif[];
  symbolsTitle?: string;
  criticalBalance: BookCriticalBalance;
  accentTone: 'ochre' | 'lapis';
}

export function DetailedAnalysisSection({
  sectionId,
  eyebrow,
  title,
  description,
  dimensions,
  symbols,
  symbolsTitle = 'Бэлгэдэл ба гол мотивууд',
  criticalBalance,
  accentTone,
}: DetailedAnalysisSectionProps) {
  const [activeId, setActiveId] = useState(dimensions[0].id);
  const activeDimension =
    dimensions.find((dim) => dim.id === activeId) ?? dimensions[0];

  const accentText =
    accentTone === 'ochre' ? 'text-[#8A4F1E]' : 'text-[#1D4E89]';
  const accentActiveTab =
    accentTone === 'ochre'
      ? 'border-[#8A4F1E] bg-[#8A4F1E] text-[#FCFBF8]'
      : 'border-[#1D4E89] bg-[#1D4E89] text-[#FCFBF8]';
  const accentActiveSub =
    accentTone === 'ochre' ? 'text-[#F3E2D0]' : 'text-[#DCE8F5]';
  const accentHoverTab =
    accentTone === 'ochre'
      ? 'hover:bg-[#F3EAE0]/70'
      : 'hover:bg-[#E6EDF5]/70';
  const accentSurface =
    accentTone === 'ochre' ? 'bg-[#F3EAE0]/55' : 'bg-[#E6EDF5]/55';
  const accentFocus =
    accentTone === 'ochre'
      ? 'focus-visible:ring-[#8A4F1E]'
      : 'focus-visible:ring-[#1D4E89]';

  return (
    <section
      aria-labelledby={`${sectionId}-heading`}
      className="mt-20 scroll-mt-20 border-t border-[#D6D0C4] pt-14"
    >
      <div className="max-w-2xl">
        <p className={`text-xs font-medium tracking-wide ${accentText}`}>
          {eyebrow}
        </p>
        <h2
          id={`${sectionId}-heading`}
          className="mt-1.5 scroll-mt-24 font-serif text-3xl font-medium text-[#1C1917]"
        >
          {title}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.78] text-[#44403C]">
          {description}
        </p>
      </div>

      {/* Interactive Analytical Dimensions */}
      <div
        role="tablist"
        aria-label={title}
        className="mt-8 grid grid-cols-1 gap-2 border-b border-[#D6D0C4] pb-6 md:grid-cols-3"
      >
        {dimensions.map((dim) => {
          const isActive = dim.id === activeDimension.id;
          return (
            <button
              key={dim.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(dim.id)}
              className={`flex flex-col items-start border px-4 py-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${accentFocus} ${
                isActive
                  ? accentActiveTab
                  : `border-[#D6D0C4] bg-[#FCFBF8] text-[#1C1917] ${accentHoverTab}`
              }`}
            >
              <span
                className={`font-mono text-xs tabular-nums ${
                  isActive ? accentActiveSub : 'text-[#78716C]'
                }`}
              >
                {dim.index} · {dim.subtitle}
              </span>
              <span className="mt-1.5 text-sm font-semibold leading-snug">
                {dim.title}
              </span>
            </button>
          );
        })}
      </div>

      <article
        role="tabpanel"
        className="mt-8 border border-[#D6D0C4] bg-[#FCFBF8] p-7 lg:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className={`font-mono text-xs tabular-nums ${accentText}`}>
              {activeDimension.index} · {activeDimension.subtitle}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium leading-tight text-[#1C1917]">
              {activeDimension.title}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#292524]">
              {activeDimension.lead}
            </p>
            <div className={`mt-6 border border-[#D6D0C4] p-4 ${accentSurface}`}>
              <p className="text-xs font-semibold text-[#1C1917]">
                Гол дүгнэлт
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#292524]">
                {activeDimension.keyInsight}
              </p>
            </div>
          </div>

          <dl className="divide-y divide-[#E6E1D7] lg:col-span-7 lg:border-l lg:border-[#D6D0C4] lg:pl-8">
            {activeDimension.points.map((pt, idx) => (
              <div
                key={pt.label}
                className={idx === 0 ? 'pb-5' : 'py-5 last:pb-0'}
              >
                <dt className="font-serif text-lg font-medium text-[#1C1917]">
                  {pt.label}
                </dt>
                <dd className="mt-1.5 text-[15px] leading-[1.74] text-[#44403C]">
                  {pt.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </article>

      {/* Optional Symbols & Motifs Breakdown */}
      {symbols && symbols.length > 0 && (
        <div className="mt-14">
          <p className="text-xs font-medium tracking-wide text-[#78716C]">
            Уран сайхны давхарга
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#1C1917]">
            {symbolsTitle}
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {symbols.map((sym) => (
              <div
                key={sym.name}
                className="flex flex-col border-t border-[#1C1917]/20 pt-4"
              >
                <p className={`text-xs font-medium ${accentText}`}>
                  {sym.category}
                </p>
                <h4 className="mt-1.5 font-serif text-xl font-medium text-[#1C1917]">
                  {sym.name}
                </h4>
                <p className="mt-2 text-sm leading-[1.7] text-[#44403C]">
                  {sym.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Balanced Critical Evaluation */}
      <div className="mt-14 border border-[#D6D0C4] bg-[#FCFBF8]">
        <div className="grid grid-cols-1 divide-y divide-[#D6D0C4] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-6 lg:p-8">
            <p className={`text-xs font-semibold ${accentText}`}>
              Хүчтэй ба үнэ цэнтэй талууд
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-[1.72] text-[#292524] list-disc ml-4">
              {criticalBalance.strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="p-6 lg:p-8">
            <p className="text-xs font-semibold text-[#57534E]">
              Хязгаарлалт ба анхаарах зүйлс
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-[1.72] text-[#44403C] list-disc ml-4">
              {criticalBalance.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#D6D0C4] bg-[#EFECE5]/60 px-6 py-4 lg:px-8">
          <p className="text-xs leading-relaxed text-[#44403C]">
            <strong className="font-semibold text-[#1C1917]">
              Уншигчийн зөвлөмж:
            </strong>{' '}
            {criticalBalance.readerGuidance}
          </p>
        </div>
      </div>
    </section>
  );
}
