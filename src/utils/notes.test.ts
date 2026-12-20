import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateNoteDraft,
  createReadingNote,
  filterNotes,
  countNotesByBook,
  sanitizeExternalUrl,
  formatShortDate,
} from './notes';

test('validateNoteDraft rejects empty title and short content', () => {
  const res = validateNoteDraft({
    title: '   ',
    chapterRef: '',
    category: 'Гол санаа',
    content: 'товч',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.title);
  assert.ok(res.errors.content);
});

test('validateNoteDraft accepts valid Mongolian reading note', () => {
  const res = validateNoteDraft({
    title: 'Залуудайн нинжин сэтгэл',
    chapterRef: 'Бүлэг 3',
    category: 'Дүр ба онцлог',
    content: 'Залуудай өөрийн аймаг омгийнхоо төлөө амиа үл хайрлан шийдвэр гаргадаг.',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('createReadingNote trims fields and applies fallback chapterRef', () => {
  const note = createReadingNote(
    'zaan-zaluudai',
    {
      title: '  Эртний ахуй  ',
      chapterRef: '   ',
      category: 'Гол санаа',
      content: '  Байгаль хүний харилцан шүтэлцээ тод харагддаг.  ',
    },
    'n-1',
    '2026-12-20T01:00:00.000Z',
  );
  assert.equal(note.title, 'Эртний ахуй');
  assert.equal(note.chapterRef, 'Ерөнхий тэмдэглэл');
  assert.equal(note.content, 'Байгаль хүний харилцан шүтэлцээ тод харагддаг.');
  assert.equal(note.id, 'n-1');
});

test('filterNotes filters by book, category, and search query in newest-first order', () => {
  const sample = [
    createReadingNote(
      'zaan-zaluudai',
      {
        title: 'Анхны сэтгэгдэл',
        chapterRef: 'Бүлэг 1',
        category: 'Гол санаа',
        content: 'Арслан зааны ангийн хэсэг гайхалтай дүрслэлтэй.',
      },
      '1',
      '2026-12-10T00:00:00.000Z',
    ),
    createReadingNote(
      'zaan-zaluudai',
      {
        title: 'Эмпати ба хүндлэл',
        chapterRef: 'Бүлэг 5',
        category: 'Амьдралд хэрэгжүүлэх',
        content: 'Бусдыг сонсох нь багийн эв нэгдэлд чухал.',
      },
      '2',
      '2026-12-15T00:00:00.000Z',
    ),
    createReadingNote(
      'eq',
      {
        title: 'Амигдалагийн дохио',
        chapterRef: 'Бүлэг 2',
        category: 'Гол санаа',
        content: 'Уур бухимдлын үед хэдэн хором амьсгал авч тайвшрах.',
      },
      '3',
      '2026-12-18T00:00:00.000Z',
    ),
  ];

  assert.equal(countNotesByBook(sample, 'zaan-zaluudai'), 2);
  assert.equal(countNotesByBook(sample, 'eq'), 1);

  const zaanAll = filterNotes(sample, 'zaan-zaluudai', 'Бүгд', '');
  assert.deepEqual(
    zaanAll.map((n) => n.id),
    ['2', '1'],
  );

  const zaanSearch = filterNotes(sample, 'zaan-zaluudai', 'Бүгд', 'арслан заан');
  assert.deepEqual(
    zaanSearch.map((n) => n.id),
    ['1'],
  );

  const zaanCat = filterNotes(
    sample,
    'zaan-zaluudai',
    'Амьдралд хэрэгжүүлэх',
    '',
  );
  assert.deepEqual(
    zaanCat.map((n) => n.id),
    ['2'],
  );
});

test('sanitizeExternalUrl blocks javascript and data schemes', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('data:text/html,hi'), null);
  assert.equal(sanitizeExternalUrl('https://example.com/ref'), 'https://example.com/ref');
  assert.equal(sanitizeExternalUrl('not-a-url'), null);
});

test('formatShortDate formats ISO dates cleanly', () => {
  assert.equal(formatShortDate('2026-12-20T05:00:00.000Z'), '2026.12.20');
  assert.equal(formatShortDate('invalid'), '');
});
