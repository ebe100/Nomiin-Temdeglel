import type { BookId, NoteCategory, ReadingNote } from '../types/book';

export const VALID_NOTE_CATEGORIES: NoteCategory[] = [
  'Гол санаа',
  'Дүр ба онцлог',
  'Амьдралд хэрэгжүүлэх',
  'Асуулт',
];

export interface NoteDraft {
  title: string;
  chapterRef: string;
  category: NoteCategory;
  content: string;
}

export interface NoteValidationResult {
  valid: boolean;
  errors: {
    title?: string;
    content?: string;
  };
}

export function validateNoteDraft(draft: NoteDraft): NoteValidationResult {
  const errors: NoteValidationResult['errors'] = {};
  const title = draft.title.trim();
  const content = draft.content.trim();

  if (!title) {
    errors.title = 'Тэмдэглэлийн гарчиг оруулна уу.';
  } else if (title.length > 140) {
    errors.title = 'Гарчиг 140 тэмдэгтээс богино байх ёстой.';
  }

  if (!content) {
    errors.content = 'Тэмдэглэлийн агуулгаа бичнэ үү.';
  } else if (content.length < 8) {
    errors.content = 'Агуулга дор хаяж 8 тэмдэгттэй байна.';
  } else if (content.length > 3000) {
    errors.content = 'Агуулга 3000 тэмдэгтээс хэтрэхгүй байна.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createReadingNote(
  bookId: BookId,
  draft: NoteDraft,
  id: string,
  nowIso: string = new Date().toISOString(),
): ReadingNote {
  return {
    id,
    bookId,
    title: draft.title.trim(),
    chapterRef: draft.chapterRef.trim() || 'Ерөнхий тэмдэглэл',
    category: VALID_NOTE_CATEGORIES.includes(draft.category)
      ? draft.category
      : 'Гол санаа',
    content: draft.content.trim(),
    createdAt: nowIso,
  };
}

export function filterNotes(
  notes: ReadingNote[],
  bookId: BookId,
  category: NoteCategory | 'Бүгд',
  query: string,
): ReadingNote[] {
  const q = query.trim().toLowerCase();
  return notes
    .filter((note) => note.bookId === bookId)
    .filter((note) => category === 'Бүгд' || note.category === category)
    .filter((note) => {
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.content.toLowerCase().includes(q) ||
        note.chapterRef.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function countNotesByBook(notes: ReadingNote[], bookId: BookId): number {
  return notes.reduce((total, note) => (note.bookId === bookId ? total + 1 : total), 0);
}

export function sanitizeExternalUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}
