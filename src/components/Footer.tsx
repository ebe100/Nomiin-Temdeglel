import type { PageRoute } from '../types/book';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-[#D6D0C4] bg-[#EFECE5]/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-serif text-lg font-medium text-[#1C1917]">
            Номын Тэмдэглэл
          </p>
          <p className="mt-1 text-xs text-[#57534E]">
            Ном унших хичээлийн бие даалтын танилцуулга · Б.Ринчен ба Даниел Гоулман
          </p>
        </div>

        <nav aria-label="Доод цэс" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#57534E]">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
          >
            Нүүр
          </button>
          <button
            type="button"
            onClick={() => onNavigate('zaan-zaluudai')}
            className="hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
          >
            Заан Залуудай
          </button>
          <button
            type="button"
            onClick={() => onNavigate('eq')}
            className="hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
          >
            Сэтгэл Хөдлөлийн Чадамж
          </button>
        </nav>
      </div>
    </footer>
  );
}
