import { ArrowRight } from 'lucide-react';
import { BookArtwork } from '../components/BookArtwork';
import { ASSETS } from '../data/books';
import type { PageRoute, ReadingNote } from '../types/book';
import { countNotesByBook } from '../utils/notes';

interface OverviewPageProps {
  notes: ReadingNote[];
  onNavigate: (route: PageRoute) => void;
}

export function OverviewPage({ notes, onNavigate }: OverviewPageProps) {
  const zaanNoteCount = countNotesByBook(notes, 'zaan-zaluudai');
  const eqNoteCount = countNotesByBook(notes, 'eq');

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      {/* Exhibition Hero */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78716C]">
              Ном унших хичээл · Бие даалт 2026
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#1C1917] sm:text-5xl">
              Уран зохиол ба сэтгэл судлалын уншлагын тэмдэглэл
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-[#44403C]">
              Бямбын Ринчений <em>«Заан Залуудай»</em> болон Даниел Гоулманы{' '}
              <em>«Сэтгэл Хөдлөлийн Чадамж»</em> бүтээл тус бүрийн нарийвчилсан
              шинжилгээ, гол санаа, дүр ба онолын задаргаа, уншлагын тэмдэглэлийг
              нэгтгэсэн дижитал танилцуулга.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-[#D6D0C4]">
            <button
              type="button"
              onClick={() => onNavigate('zaan-zaluudai')}
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#8A4F1E] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FCFBF8] transition-colors hover:bg-[#6E3E17] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4F1E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1]"
            >
              <span>Заан Залуудай</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('eq')}
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#1D4E89]/40 bg-[#FCFBF8] px-5 py-2.5 text-xs font-semibold text-[#1D4E89] transition-colors hover:bg-[#E6EDF5] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1]"
            >
              <span>Сэтгэл Хөдлөл</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <figure className="lg:col-span-7 flex flex-col">
          <div className="aspect-[16/10] w-full overflow-hidden border border-[#D6D0C4] bg-[#EFECE5] lg:h-full lg:aspect-auto">
            <BookArtwork
              src={ASSETS.heroDesk}
              alt="Чулуун ширээн дээр тавьсан хоёр ном, хүрэл хавчуурга, нүдний шил болон талын өвс"
              fallbackTitle="Номын Тэмдэглэл"
              tone="neutral"
            />
          </div>
          <figcaption className="mt-2.5 text-xs italic font-serif text-[#78716C]">
            Зураг 1 — Уншлагын ширээ: Б.Ринчен ба Даниел Гоулманы бүтээлүүд
          </figcaption>
        </figure>
      </section>

      {/* Operational Exhibition Summary Ribbon */}
      <section
        aria-label="Төслийн товч мэдээлэл"
        className="mt-14 grid grid-cols-2 gap-6 border-y border-[#D6D0C4] py-6 md:grid-cols-4"
      >
        <div>
          <p className="text-xs text-[#78716C]">Уншсан бүтээл</p>
          <p className="mt-1 font-serif text-2xl font-medium text-[#1C1917] tabular-nums">
            2 ном
          </p>
        </div>
        <div>
          <p className="text-xs text-[#78716C]">Хадгалсан тэмдэглэл</p>
          <p className="mt-1 font-serif text-2xl font-medium text-[#1C1917] tabular-nums">
            {notes.length} бичлэг
          </p>
        </div>
        <div>
          <p className="text-xs text-[#78716C]">Нарийвчилсан шинжилгээ</p>
          <p className="mt-1 font-serif text-2xl font-medium text-[#1C1917] tabular-nums">
            Ном тус бүр
          </p>
        </div>
        <div>
          <p className="text-xs text-[#78716C]">Хуудасны бүтэц</p>
          <p className="mt-1 font-serif text-2xl font-medium text-[#1C1917] tabular-nums">
            Тустаа 3 хэсэг
          </p>
        </div>
      </section>

      {/* Two Dedicated Books Showcase */}
      <section aria-labelledby="books-heading" className="mt-20">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78716C]">
              Тусдаа хуудсууд · Уншлагын дэлгэрэнгүй танилцуулга
            </p>
            <h2
              id="books-heading"
              className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]"
            >
              Сонгосон хоёр бүтээл
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#57534E]">
            Ном тус бүрийг өөрийн хуудас, агуулгын бүтэц, хувийн тэмдэглэл хөтлөх
            хэсэгтэйгээр зохион байгуулсан.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {/* Book 1: Zaan Zaluudai */}
          <article className="group flex flex-col border border-[#D6D0C4] bg-[#FCFBF8]">
            <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D6D0C4] bg-[#F3EAE0]">
              <BookArtwork
                src={ASSETS.zaanCover}
                alt="Заан Залуудай номын бэлгэдэл зураг — манан дунд уул даван алхах арслан зааны сүрэг"
                fallbackTitle="Заан Залуудай"
                tone="ochre"
                className="transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
              <div>
                <p className="text-xs text-[#8A4F1E]">
                  Бямбын Ринчен · Түүхэн роман · {zaanNoteCount} тэмдэглэл
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[#1C1917]">
                  Заан Залуудай
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#44403C]">
                  Арслан зааны эрин үеийн Монгол нутгийн ахуй, байгалийг танин
                  мэдэх ажиглалт, ахмад ба залуу үеийн холбоо болон омгийн хүнлэг
                  чанарыг харуулсан сонгодог бүтээл.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E6E1D7]">
                <button
                  type="button"
                  onClick={() => onNavigate('zaan-zaluudai')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A4F1E] transition-colors hover:text-[#633814] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4F1E] focus-visible:ring-offset-2"
                >
                  <span>Заан Залуудай хуудас руу орох</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Book 2: Emotional Intelligence */}
          <article className="group flex flex-col border border-[#D6D0C4] bg-[#FCFBF8]">
            <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D6D0C4] bg-[#E6EDF5]">
              <BookArtwork
                src={ASSETS.eqCover}
                alt="Сэтгэл Хөдлөлийн Чадамж номын бэлгэдэл зураг — тогтуун усан дээр огтлолцох хөх, цагаан шаазан нум ба долгион"
                fallbackTitle="Сэтгэл Хөдлөлийн Чадамж"
                tone="lapis"
                className="transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
              <div>
                <p className="text-xs text-[#1D4E89]">
                  Даниел Гоулман · Сэтгэл судлал · {eqNoteCount} тэмдэглэл
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[#1C1917]">
                  Сэтгэл Хөдлөлийн Чадамж
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#44403C]">
                  Өөрийгөө таних, сэтгэл хөдлөлөө удирдах, дотоод урам зориг,
                  эмпати болон нийгмийн харилцааны таван тулгуур чадварыг тархи
                  судлалын баримтаар тайлбарласан бүтээл.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E6E1D7]">
                <button
                  type="button"
                  onClick={() => onNavigate('eq')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4E89] transition-colors hover:text-[#153966] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89] focus-visible:ring-offset-2"
                >
                  <span>Сэтгэл Хөдлөл хуудас руу орох</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
