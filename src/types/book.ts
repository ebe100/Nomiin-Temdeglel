export type PageRoute = 'overview' | 'zaan-zaluudai' | 'eq';

export type BookId = 'zaan-zaluudai' | 'eq';

export type NoteCategory =
  | 'Гол санаа'
  | 'Дүр ба онцлог'
  | 'Амьдралд хэрэгжүүлэх'
  | 'Асуулт';

export interface ReadingNote {
  id: string;
  bookId: BookId;
  title: string;
  chapterRef: string;
  category: NoteCategory;
  content: string;
  createdAt: string;
}

export interface BookDossierField {
  label: string;
  value: string;
}

export interface ChapterStage {
  index: string;
  title: string;
  period: string;
  summary: string;
  lesson: string;
}

export interface CharacterProfile {
  name: string;
  role: string;
  traits: string;
  analysis: string;
}

export interface EqPillar {
  id: string;
  index: string;
  name: string;
  englishName: string;
  summary: string;
  brainLink: string;
  studentScenario: string;
  practiceTip: string;
  riskWhenLow: string;
}

export interface AnalysisPoint {
  label: string;
  detail: string;
}

export interface DetailedAnalysisDimension {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  lead: string;
  points: AnalysisPoint[];
  keyInsight: string;
}

export interface SymbolMotif {
  name: string;
  category: string;
  meaning: string;
}

export interface BookCriticalBalance {
  strengths: string[];
  limitations: string[];
  readerGuidance: string;
}
