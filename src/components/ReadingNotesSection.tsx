import { useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import type { BookId, NoteCategory, ReadingNote } from '../types/book';
import {
  VALID_NOTE_CATEGORIES,
  createReadingNote,
  filterNotes,
  formatShortDate,
  validateNoteDraft,
} from '../utils/notes';

interface ReadingNotesSectionProps {
  bookId: BookId;
  bookTitle: string;
  accentTone: 'ochre' | 'lapis';
  notes: ReadingNote[];
  onAddNote: (note: ReadingNote) => void;
  onDeleteNote: (id: string) => void;
}

export function ReadingNotesSection({
  bookId,
  bookTitle,
  accentTone,
  notes,
  onAddNote,
  onDeleteNote,
}: ReadingNotesSectionProps) {
  const [filterCategory, setFilterCategory] = useState<NoteCategory | 'Бүгд'>('Бүгд');
  const [searchQuery, setSearchQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [chapterRef, setChapterRef] = useState('');
  const [category, setCategory] = useState<NoteCategory>('Гол санаа');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});

  const visibleNotes = useMemo(
    () => filterNotes(notes, bookId, filterCategory, searchQuery),
    [notes, bookId, filterCategory, searchQuery],
  );

  const totalForBook = useMemo(
    () => notes.filter((n) => n.bookId === bookId).length,
    [notes, bookId],
  );

  const accentButtonClass =
    accentTone === 'ochre'
      ? 'bg-[#8A4F1E] hover:bg-[#703F17] text-[#FCFBF8]'
      : 'bg-[#1D4E89] hover:bg-[#163D6B] text-[#FCFBF8]';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateNoteDraft({ title, chapterRef, category, content });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const newNote = createReadingNote(
      bookId,
      { title, chapterRef, category, content },
      `${bookId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    );

    onAddNote(newNote);
    setTitle('');
    setChapterRef('');
    setCategory('Гол санаа');
    setContent('');
    setErrors({});
    setFormOpen(false);
  };

  return (
    <section
      aria-labelledby="notes-heading"
      className="border-t border-[#D6D0C4] pt-14"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#78716C]">
            Хувийн тэмдэглэлийн дэвтэр · Нийт {totalForBook} тэмдэглэл
          </p>
          <h2
            id="notes-heading"
            className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]"
          >
            {bookTitle} — Миний тэмдэглэлүүд
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setFormOpen((prev) => !prev)}
          className={`inline-flex min-h-[40px] items-center justify-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1] ${accentButtonClass}`}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{formOpen ? 'Маягт хаах' : 'Тэмдэглэл нэмэх'}</span>
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 border border-[#D6D0C4] bg-[#FCFBF8] p-6 lg:p-8"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor={`note-title-${bookId}`}
                className="block text-xs font-semibold text-[#1C1917]"
              >
                Гарчиг
              </label>
              <input
                id={`note-title-${bookId}`}
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
                }}
                placeholder="Жишээ нь: Залуудайн тэсвэрт чанар"
                className="mt-1.5 w-full border border-[#D6D0C4] bg-[#F8F6F1] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#1C1917] focus:outline-none"
              />
              {errors.title && (
                <p role="alert" className="mt-1.5 text-xs text-[#9A3412]">
                  {errors.title}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`note-chapter-${bookId}`}
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  Бүлэг эсвэл хуудас
                </label>
                <input
                  id={`note-chapter-${bookId}`}
                  type="text"
                  value={chapterRef}
                  onChange={(e) => setChapterRef(e.target.value)}
                  placeholder="Бүлэг 3 · х. 48"
                  className="mt-1.5 w-full border border-[#D6D0C4] bg-[#F8F6F1] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#1C1917] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`note-cat-${bookId}`}
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  Ангилал
                </label>
                <select
                  id={`note-cat-${bookId}`}
                  value={category}
                  onChange={(e) => setCategory(e.target.value as NoteCategory)}
                  className="mt-1.5 w-full border border-[#D6D0C4] bg-[#F8F6F1] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#1C1917] focus:outline-none"
                >
                  {VALID_NOTE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor={`note-content-${bookId}`}
              className="block text-xs font-semibold text-[#1C1917]"
            >
              Тэмдэглэлийн агуулга
            </label>
            <textarea
              id={`note-content-${bookId}`}
              rows={4}
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errors.content) setErrors((prev) => ({ ...prev, content: undefined }));
              }}
              placeholder="Унших явцдаа анзаарсан гол санаа, сэтгэгдэл, илтгэлд ашиглах дүгнэлтээ бичээрэй..."
              className="mt-1.5 w-full border border-[#D6D0C4] bg-[#F8F6F1] px-3.5 py-2.5 text-sm leading-relaxed text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#1C1917] focus:outline-none"
            />
            {errors.content && (
              <p role="alert" className="mt-1.5 text-xs text-[#9A3412]">
                {errors.content}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setErrors({});
              }}
              className="min-h-[40px] border border-[#D6D0C4] bg-transparent px-4 py-2 text-xs font-medium text-[#57534E] hover:bg-[#EFECE5] hover:text-[#1C1917] cursor-pointer"
            >
              Болих
            </button>
            <button
              type="submit"
              className={`min-h-[40px] px-5 py-2 text-xs font-semibold tracking-wide cursor-pointer ${accentButtonClass}`}
            >
              Тэмдэглэл хадгалах
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 flex flex-col gap-4 border-b border-[#D6D0C4] pb-5 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Тэмдэглэлийн ангилал"
          className="flex flex-wrap items-center gap-1 bg-[#EFECE5] p-1"
        >
          {(['Бүгд', ...VALID_NOTE_CATEGORIES] as const).map((cat) => {
            const active = filterCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FCFBF8] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Тэмдэглэл хайх"
            placeholder="Тэмдэглэл хайх..."
            className="w-full border border-[#D6D0C4] bg-[#FCFBF8] py-2 pl-9 pr-3 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1C1917] focus:outline-none"
          />
        </div>
      </div>

      {visibleNotes.length === 0 ? (
        <div className="border-b border-[#E6E1D7] py-12 text-center">
          <p className="font-serif text-lg text-[#57534E]">
            Хайлт болон ангилалд тохирох тэмдэглэл алга байна.
          </p>
          <p className="mt-1 text-xs text-[#78716C]">
            Шинэ тэмдэглэл нэмэх эсвэл шүүлтүүрээ цэвэрлэн үзнэ үү.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-[#D6D0C4]">
          {visibleNotes.map((note) => (
            <li key={note.id} className="py-7">
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                    <span>{note.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{note.chapterRef}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {formatShortDate(note.createdAt)}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-medium text-[#1C1917]">
                    {note.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.75] text-[#44403C]">
                    {note.content}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label={`"${note.title}" тэмдэглэлийг устгах`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-[#78716C] transition-colors hover:bg-[#EFECE5] hover:text-[#9A3412] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412]"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
