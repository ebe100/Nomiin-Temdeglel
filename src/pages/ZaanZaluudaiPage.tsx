import { ArrowLeft } from 'lucide-react';
import { BookArtwork } from '../components/BookArtwork';
import { DetailedAnalysisSection } from '../components/DetailedAnalysisSection';
import { ReadingNotesSection } from '../components/ReadingNotesSection';
import {
  ASSETS,
  ZAAN_CHARACTERS,
  ZAAN_CRITICAL_BALANCE,
  ZAAN_DEEP_ANALYSIS,
  ZAAN_DOSSIER,
  ZAAN_REFLECTIONS,
  ZAAN_STAGES,
  ZAAN_SYMBOLS,
} from '../data/books';
import type { PageRoute, ReadingNote } from '../types/book';

interface ZaanZaluudaiPageProps {
  notes: ReadingNote[];
  onAddNote: (note: ReadingNote) => void;
  onDeleteNote: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function ZaanZaluudaiPage({
  notes,
  onAddNote,
  onDeleteNote,
  onNavigate,
}: ZaanZaluudaiPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
      <div className="mb-8 flex items-center justify-start">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] transition-colors hover:text-[#1C1917] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Нүүр хуудас руу буцах</span>
        </button>
      </div>

      {/* Header & Archival Dossier */}
      <section className="grid grid-cols-1 items-start gap-10 border-b border-[#D6D0C4] pb-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="aspect-[3/4] w-full overflow-hidden border border-[#D6D0C4] bg-[#F3EAE0]">
            <BookArtwork
              src={ASSETS.zaanCover}
              alt="Заан Залуудай номын зураг — манан дунд алхах арслан зааны сүрэг"
              fallbackTitle="Заан Залуудай"
              tone="ochre"
            />
          </div>
          <p className="mt-2.5 text-xs font-serif italic text-[#78716C]">
            Зураг 2 — Балар эртний Монголын байгаль, арслан зааны эрин үеийн бэлгэдэл
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-[#8A4F1E]">
            01 · Бямбын Ринчен · Түүхэн уран зохиол
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#1C1917] sm:text-5xl">
            Заан Залуудай
          </h1>
          <p className="drop-cap mt-6 max-w-2xl text-[16px] leading-[1.82] text-[#292524]">
            Энэхүү роман нь Монголын нэрт эрдэмтэн, зохиолч Бямбын Ринчений
            археологи, угсаатны зүй, хэл шинжлэлийн арвин мэдлэг дээр тулгуурлан
            бүтээсэн балар эртний ертөнцийн тухай зохиол юм. Уншигч уг номоос
            зөвхөн эртний анчдын амьдралыг бус, хүн төрөлхтний ажиглалт, тэвчээр,
            бие биенээ хамгаалах хүнлэг чанарын үндэс хэрхэн бүрэлдсэнийг олж харна.
          </p>

          <dl className="mt-10 divide-y divide-[#D6D0C4] border-y border-[#D6D0C4]">
            {ZAAN_DOSSIER.map((item) => (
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

      {/* Narrative Stages */}
      <section aria-labelledby="stages-heading" className="mt-16">
        <p className="text-xs font-medium tracking-wide text-[#78716C]">
          Агуулгын бүтэц ба үе шат
        </p>
        <h2
          id="stages-heading"
          className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]"
        >
          Номын гол шугам ба сургамж
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {ZAAN_STAGES.map((stage) => (
            <article
              key={stage.index}
              className="flex flex-col justify-between border-t border-[#1C1917]/20 pt-5"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#8A4F1E]">
                  <span className="font-mono tabular-nums">{stage.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{stage.period}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#1C1917]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.72] text-[#44403C]">
                  {stage.summary}
                </p>
              </div>

              <p className="mt-4 pt-3 border-t border-[#E6E1D7] text-xs leading-relaxed text-[#57534E]">
                <strong className="font-semibold text-[#1C1917]">Гол сургамж:</strong>{' '}
                {stage.lesson}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Character Profiles */}
      <section
        aria-labelledby="characters-heading"
        className="mt-20 border-t border-[#D6D0C4] pt-14"
      >
        <p className="text-xs font-medium tracking-wide text-[#78716C]">
          Дүрүүдийн шинжилгээ
        </p>
        <h2
          id="characters-heading"
          className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]"
        >
          Гол дүр ба хамтын харилцаа
        </h2>

        <div className="mt-8 divide-y divide-[#D6D0C4] border-y border-[#D6D0C4]">
          {ZAAN_CHARACTERS.map((char) => (
            <article
              key={char.name}
              className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                  {char.name}
                </h3>
                <p className="mt-1 text-xs text-[#8A4F1E]">{char.role}</p>
                <p className="mt-2 text-xs text-[#78716C]">{char.traits}</p>
              </div>
              <p className="max-w-2xl text-[15px] leading-[1.78] text-[#44403C] lg:col-span-8">
                {char.analysis}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Core Reflections Pull Quote Band */}
      <section className="my-20 border-y border-[#D6D0C4] bg-[#F3EAE0]/50 px-6 py-12 text-center lg:px-12">
        <p className="mx-auto max-w-2xl font-serif text-2xl italic leading-relaxed text-[#1C1917] sm:text-[26px]">
          «Хүн байгалийн сүр хүчнээс хүчирхэг биш боловч ажиглалт, тэвчээр,
          бие биенээ хамгаалах хүнлэг сэтгэлээрээ түүхийг бүтээдэг.»
        </p>
        <p className="mt-4 text-xs text-[#78716C]">
          Номоос уншиж авсан нэгтгэсэн гол дүгнэлт · Б.Ринчен «Заан Залуудай»
        </p>
      </section>

      {/* Detailed Analysis Section */}
      <DetailedAnalysisSection
        sectionId="zaan-analysis"
        eyebrow="Нарийвчилсан шинжилгээ"
        title="Зохиомж, хэл найруулга, бэлгэдэл ба шүүмжлэлт үнэлгээ"
        description="Бямбын Ринчений «Заан Залуудай» романыг зохиомжийн бүтэц, уран сайхны хэл найруулга, түүх–соёлын хам сэдэв болон бэлгэдлийн давхаргаар нарийвчлан задлан шинжилсэн хэсэг."
        dimensions={ZAAN_DEEP_ANALYSIS}
        symbols={ZAAN_SYMBOLS}
        symbolsTitle="Бэлгэдэл ба гол мотивууд"
        criticalBalance={ZAAN_CRITICAL_BALANCE}
        accentTone="ochre"
      />

      {/* Analytical Essays */}
      <section aria-labelledby="reflections-heading" className="mt-20 mb-16">
        <p className="text-xs font-medium tracking-wide text-[#78716C]">
          Уншлагын эргэцүүлэл
        </p>
        <h2
          id="reflections-heading"
          className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]"
        >
          Өнөөгийн бидэнд яагаад чухал вэ?
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {ZAAN_REFLECTIONS.map((ref, idx) => (
            <div key={ref.heading}>
              <span className="font-mono text-xs text-[#8A4F1E] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#1C1917]">
                {ref.heading}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.72] text-[#44403C]">
                {ref.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ReadingNotesSection
        bookId="zaan-zaluudai"
        bookTitle="Заан Залуудай"
        accentTone="ochre"
        notes={notes}
        onAddNote={onAddNote}
        onDeleteNote={onDeleteNote}
      />
    </div>
  );
}
