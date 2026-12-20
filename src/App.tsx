import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { INITIAL_READING_NOTES } from './data/books';
import { EmotionalIntelligencePage } from './pages/EmotionalIntelligencePage';
import { OverviewPage } from './pages/OverviewPage';
import { ZaanZaluudaiPage } from './pages/ZaanZaluudaiPage';
import type { PageRoute, ReadingNote } from './types/book';

const NOTES_STORAGE_KEY = 'nomyn-temdeglel-notes-v1';
const VALID_ROUTES: PageRoute[] = [
  'overview',
  'zaan-zaluudai',
  'eq',
];

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'overview';
  const hash = window.location.hash.replace(/^#/, '') as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'overview';
}

function loadStoredNotes(): ReadingNote[] {
  if (typeof window === 'undefined') return INITIAL_READING_NOTES;
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return INITIAL_READING_NOTES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as ReadingNote[];
    }
    return INITIAL_READING_NOTES;
  } catch {
    return INITIAL_READING_NOTES;
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [notes, setNotes] = useState<ReadingNote[]>(loadStoredNotes);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [notes]);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace(/^#/, '') as PageRoute;
      if (VALID_ROUTES.includes(next)) {
        setRoute(next);
      } else if (!next) {
        setRoute('overview');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.location.hash = nextRoute === 'overview' ? '' : nextRoute;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAddNote = (note: ReadingNote) => {
    setNotes((prev) => [note, ...prev]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F6F1] text-[#1C1917]">
      <Navbar activeRoute={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route === 'overview' && (
          <OverviewPage notes={notes} onNavigate={handleNavigate} />
        )}
        {route === 'zaan-zaluudai' && (
          <ZaanZaluudaiPage
            notes={notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onNavigate={handleNavigate}
          />
        )}
        {route === 'eq' && (
          <EmotionalIntelligencePage
            notes={notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
