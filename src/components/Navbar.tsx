import React, { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { Language, PageRoute, SITE_CONFIG, ThemeMode } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';

interface NavbarProps {
  lang: Language;
  onToggleLang: (nextLang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  t: TranslationContent;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  currentPage,
  onNavigate,
  t,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const navItems: {
    key: string;
    label: string;
    page: PageRoute;
    sectionId?: string;
    isActive: boolean;
  }[] = [
    { key: 'home', label: t.nav.home, page: 'home', isActive: currentPage === 'home' },
    { key: 'about', label: t.nav.about, page: 'about', isActive: currentPage === 'about' },
    { key: 'features', label: t.nav.features, page: 'home', sectionId: 'features', isActive: false },
    { key: 'screenshots', label: t.nav.screenshots, page: 'home', sectionId: 'screenshots', isActive: false },
    { key: 'download', label: t.nav.download, page: 'home', sectionId: 'download', isActive: false },
    { key: 'reviews', label: t.nav.reviews, page: 'home', sectionId: 'reviews', isActive: false },
    { key: 'developer', label: t.nav.developer, page: 'home', sectionId: 'developer', isActive: false },
    { key: 'contact', label: t.nav.contact, page: 'contact', isActive: currentPage === 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/92 dark:bg-[#0B0B0B]/92 backdrop-blur-md border-b border-neutral-200 dark:border-white/[0.08] transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E53935] rounded-sm cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full overflow-hidden border border-neutral-200 dark:border-white/15 bg-neutral-100 dark:bg-[#141414] shrink-0 flex items-center justify-center">
            <img
              src={SITE_CONFIG.brand.emblemSrc}
              alt={SITE_CONFIG.brand.enName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.16]"
            />
          </span>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-neutral-900 dark:text-white">
            {t.nav.brandPrimary}
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleLinkClick(item.page, item.sectionId)}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E53935] ${
                item.isActive
                  ? 'text-neutral-950 dark:text-white'
                  : 'text-neutral-600 hover:text-neutral-950 dark:text-[#A3A3A3] dark:hover:text-white'
              }`}
            >
              {item.label}
              <span
                className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E53935] transition-opacity duration-150 ${
                  item.isActive ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Theme Switcher (Light default / Dark optional) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? t.nav.switchToDark : t.nav.switchToLight}
            title={theme === 'light' ? t.nav.switchToDark : t.nav.switchToLight}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-neutral-100 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] text-neutral-700 dark:text-[#D4D4D4] hover:text-neutral-950 dark:hover:text-white hover:border-neutral-300 dark:hover:border-white/25 transition-colors cursor-pointer shrink-0"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center p-0.5 rounded-lg bg-neutral-100 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1]"
          >
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[32px] ${
                lang === 'bn'
                  ? 'bg-[#E53935] text-white'
                  : 'text-neutral-600 hover:text-neutral-950 dark:text-[#A3A3A3] dark:hover:text-white'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[32px] flex items-center gap-1 ${
                lang === 'en'
                  ? 'bg-[#E53935] text-white'
                  : 'text-neutral-600 hover:text-neutral-950 dark:text-[#A3A3A3] dark:hover:text-white'
              }`}
            >
              <Globe className="w-3 h-3" aria-hidden="true" />
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-neutral-100 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] text-neutral-800 dark:text-white hover:border-neutral-300 dark:hover:border-white/25 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 dark:border-white/[0.08] bg-white dark:bg-[#0B0B0B] px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleLinkClick(item.page, item.sectionId)}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  item.isActive
                    ? 'bg-neutral-100 dark:bg-[#141414] text-neutral-950 dark:text-white border border-neutral-200 dark:border-white/[0.08]'
                    : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-50 dark:text-[#B3B3B3] dark:hover:text-white dark:hover:bg-[#141414]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-2 pt-3 border-t border-neutral-200 dark:border-white/[0.08] flex items-center gap-4 px-3">
              <button
                type="button"
                onClick={() => handleLinkClick('terms')}
                className="text-xs text-neutral-600 hover:text-neutral-950 dark:text-[#A3A3A3] dark:hover:text-white py-2 cursor-pointer"
              >
                {t.nav.terms}
              </button>
              <span className="text-neutral-300 dark:text-white/20" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleLinkClick('privacy')}
                className="text-xs text-neutral-600 hover:text-neutral-950 dark:text-[#A3A3A3] dark:hover:text-white py-2 cursor-pointer"
              >
                {t.nav.privacy}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
