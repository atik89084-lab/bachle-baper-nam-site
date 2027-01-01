import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Language, ScreenshotItem, SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';

interface ScreenshotGalleryProps {
  lang: Language;
  t: TranslationContent;
}

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({ lang, t }) => {
  const items = SITE_CONFIG.screenshots;
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);

  const activeIndex = items.findIndex((item) => item.id === activeLightboxId);
  const activeItem: ScreenshotItem | null =
    activeIndex >= 0 ? items[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLightboxId(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeIndex + 1) % items.length;
        setActiveLightboxId(items[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (activeIndex - 1 + items.length) % items.length;
        setActiveLightboxId(items[prevIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem, activeIndex, items]);

  const goPrev = () => {
    const prevIdx = (activeIndex - 1 + items.length) % items.length;
    setActiveLightboxId(items[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % items.length;
    setActiveLightboxId(items[nextIdx].id);
  };

  return (
    <section
      id="screenshots"
      className="py-20 sm:py-24 border-t border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-[#0E0E0E] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
            <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
            <span>{t.screenshots.kicker}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            {t.screenshots.heading}
          </h2>
          <p className="text-base text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
            {t.screenshots.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveLightboxId(item.id)}
              className="group text-left flex flex-col rounded-xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] hover:border-[#E53935]/60 dark:hover:border-[#E53935]/55 shadow-sm dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E53935]"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-neutral-900 dark:bg-[#0B0B0B]">
                <img
                  src={item.src}
                  alt={item.title[lang]}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-4">
                  <span className="text-xs font-medium text-white flex items-center gap-1.5">
                    <Expand className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />
                    {t.screenshots.clickToExpand}
                  </span>
                </div>
              </div>
              <div className="p-4 border-t border-neutral-100 dark:border-white/[0.06] space-y-1.5">
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-white group-hover:text-[#E53935] transition-colors">
                  {item.title[lang]}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
                  {item.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveLightboxId(null)}
        >
          <div
            className="relative w-full max-w-2xl flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-white truncate">
                  {activeItem.title[lang]}
                </h3>
                <p className="text-xs text-neutral-300 truncate">
                  {activeItem.caption[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightboxId(null)}
                aria-label={t.screenshots.closeLightbox}
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] border border-white/15 text-white hover:border-[#E53935] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.screenshots.prevImage}
                className="absolute left-2 sm:-left-14 z-10 w-10 h-10 rounded-lg bg-[#141414]/90 border border-white/15 text-white hover:border-[#E53935] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="max-h-[75vh] rounded-xl overflow-hidden border border-white/15 bg-[#0B0B0B]">
                <img
                  src={activeItem.src}
                  alt={activeItem.title[lang]}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto object-contain mx-auto"
                />
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label={t.screenshots.nextImage}
                className="absolute right-2 sm:-right-14 z-10 w-10 h-10 rounded-lg bg-[#141414]/90 border border-white/15 text-white hover:border-[#E53935] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
