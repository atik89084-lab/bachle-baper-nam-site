import React from 'react';
import {
  Download,
  FileText,
  Gamepad2,
  Home,
  Image as ImageIcon,
  Info,
  Layers,
  Mail,
  ShieldCheck,
  Star,
  User,
} from 'lucide-react';
import { PageRoute, SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  t: TranslationContent;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, t }) => {
  const gameLinks: {
    label: string;
    page: PageRoute;
    sectionId?: string;
    icon: React.ReactNode;
  }[] = [
    {
      label: t.footer.links.home,
      page: 'home',
      icon: <Home className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.aboutGame,
      page: 'home',
      sectionId: 'about-game',
      icon: <Gamepad2 className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.features,
      page: 'home',
      sectionId: 'features',
      icon: <Layers className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.screenshots,
      page: 'home',
      sectionId: 'screenshots',
      icon: <ImageIcon className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.demo,
      page: 'home',
      sectionId: 'demo',
      icon: <Gamepad2 className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.download,
      page: 'home',
      sectionId: 'download',
      icon: <Download className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.reviews,
      page: 'home',
      sectionId: 'reviews',
      icon: <Star className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
  ];

  const infoLinks: {
    label: string;
    page: PageRoute;
    sectionId?: string;
    icon: React.ReactNode;
  }[] = [
    {
      label: t.footer.links.aboutDeveloper,
      page: 'home',
      sectionId: 'developer',
      icon: <User className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.nav.about,
      page: 'about',
      icon: <Info className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.terms,
      page: 'terms',
      icon: <FileText className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.privacy,
      page: 'privacy',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
    {
      label: t.footer.links.contact,
      page: 'contact',
      icon: <Mail className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />,
    },
  ];

  const btnClass =
    'group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-neutral-50 hover:bg-[#E53935]/[0.06] dark:bg-[#0B0B0B] dark:hover:bg-[#E53935]/[0.12] border border-neutral-200 dark:border-white/[0.1] hover:border-[#E53935]/55 dark:hover:border-[#E53935]/55 text-neutral-800 dark:text-[#E5E5E5] hover:text-[#E53935] dark:hover:text-white shadow-2xs transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap';

  return (
    <footer className="border-t border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-[#0B0B0B] text-neutral-900 dark:text-white transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-7 space-y-10">
        {/* Centered Brand Block */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#E53935]/40 bg-white dark:bg-[#141414] shadow-sm">
            <img
              src={SITE_CONFIG.brand.emblemSrc}
              alt={SITE_CONFIG.brand.enName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.16]"
            />
          </div>
          <div className="space-y-0.5">
            <h2 className="font-display font-bold text-xl text-neutral-950 dark:text-white">
              {t.footer.brandColumnTitle}
            </h2>
            <p className="text-xs font-semibold tracking-wider text-neutral-500 dark:text-[#A3A3A3]">
              {SITE_CONFIG.brand.enName}
            </p>
          </div>
          <p className="text-sm text-neutral-600 dark:text-[#A3A3A3] max-w-md">
            {t.footer.tagline}
          </p>
        </div>

        {/* Balanced Side-by-Side Button Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-5 sm:p-6 space-y-3.5 shadow-xs dark:shadow-none">
            <h3 className="inline-flex items-center justify-center md:justify-start gap-2 w-full text-xs font-bold tracking-wider text-neutral-900 dark:text-white">
              <span className="w-1.5 h-3.5 rounded-sm bg-[#E53935]" aria-hidden="true" />
              <span>{t.footer.gameColumnTitle}</span>
            </h3>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              {gameLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.page, item.sectionId)}
                  className={btnClass}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-5 sm:p-6 space-y-3.5 shadow-xs dark:shadow-none">
            <h3 className="inline-flex items-center justify-center md:justify-start gap-2 w-full text-xs font-bold tracking-wider text-neutral-900 dark:text-white">
              <span className="w-1.5 h-3.5 rounded-sm bg-[#E53935]" aria-hidden="true" />
              <span>{t.footer.infoColumnTitle}</span>
            </h3>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              {infoLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.page, item.sectionId)}
                  className={btnClass}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Fixed Centered Bottom Copyright */}
        <div className="pt-6 border-t border-neutral-200 dark:border-white/[0.08] text-center">
          <p className="text-xs text-neutral-500 dark:text-[#8E8E8E] tabular-nums">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
