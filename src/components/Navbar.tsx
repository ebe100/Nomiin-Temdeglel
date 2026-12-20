import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/book';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: Array<{ route: PageRoute; label: string }> = [
  { route: 'overview', label: 'Нүүр' },
  { route: 'zaan-zaluudai', label: 'Заан Залуудай' },
  { route: 'eq', label: 'Сэтгэл хөдлөлийн чадамж' },
];

export function Navbar({ activeRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6D0C4] bg-[#F8F6F1]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1]"
        >
          Номын Тэмдэглэл
        </button>

        <nav
          aria-label="Үндсэн цэс"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeRoute === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleSelect(link.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F1] ${
                  isActive
                    ? 'text-[#1C1917] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#1C1917]'
                    : 'hover:text-[#1C1917]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Цэс хаах' : 'Цэс нээх'}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center text-[#1C1917] hover:bg-[#EFECE5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4E89]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Гар утасны цэс"
          className="md:hidden border-t border-[#D6D0C4] bg-[#F8F6F1] px-6 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeRoute === link.route;
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => handleSelect(link.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between px-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#1C1917] bg-[#EFECE5]'
                      : 'text-[#57534E] hover:bg-[#EFECE5] hover:text-[#1C1917]'
                  }`}
                >
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
