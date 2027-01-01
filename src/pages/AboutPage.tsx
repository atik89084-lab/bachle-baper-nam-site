import React from 'react';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { PageRoute, SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';

interface AboutPageProps {
  t: TranslationContent;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ t, onNavigate }) => {
  return (
    <div className="py-16 sm:py-24 bg-white dark:bg-[#0B0B0B] transition-colors duration-200">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Page Header & Opening Narrative */}
        <div className="space-y-6 border-b border-neutral-200 dark:border-white/[0.08] pb-10">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-neutral-950 dark:text-[#A3A3A3] dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {t.aboutPage.backHome}
          </button>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
              <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
              <span>{t.aboutPage.kicker}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white">
              {t.aboutPage.heading}
            </h1>
            <p className="font-display text-lg sm:text-xl font-bold bg-gradient-to-r from-[#D32F2F] via-[#E53935] to-[#F4511E] dark:from-[#FF6B6B] dark:via-[#FF5252] dark:to-[#FF8A65] bg-clip-text text-transparent">
              {t.aboutPage.subtitle}
            </p>
          </div>

          <div className="space-y-4 pt-2">
            {t.aboutPage.introParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[17px] text-neutral-700 dark:text-[#D4D4D4] leading-[1.8]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Structured Sections */}
        <div className="divide-y divide-neutral-200 dark:divide-white/[0.08]">
          {t.aboutPage.sections.map((section, idx) => (
            <section key={idx} className="py-10 first:pt-0 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
                {section.title}
              </h2>

              {section.developerCard && (
                <div className="rounded-xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-4 sm:p-5 flex items-center gap-4">
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-[#0B0B0B] shrink-0">
                    {SITE_CONFIG.developer.portraitIsCroppedScreenshot ? (
                      <img
                        src={SITE_CONFIG.developer.portraitSrc}
                        alt={section.developerCard.name}
                        referrerPolicy="no-referrer"
                        className="absolute left-0 w-full max-w-none h-auto"
                        style={{ top: '-62.5%' }}
                      />
                    ) : (
                      <img
                        src={SITE_CONFIG.developer.portraitSrc}
                        alt={section.developerCard.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-display text-base sm:text-lg font-bold text-neutral-950 dark:text-white">
                      {section.developerCard.name}
                    </h3>
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-red-50 dark:bg-[#E53935]/15 border border-red-200/70 dark:border-[#E53935]/25 text-xs font-semibold text-red-700 dark:text-[#FF7875]">
                      {section.developerCard.role}
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {section.body.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base text-neutral-700 dark:text-[#D4D4D4] leading-[1.8]"
                  >
                    {p}
                  </p>
                ))}
              </div>

              {section.highlights && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {section.highlights.map((item, hIdx) => (
                    <div
                      key={hIdx}
                      className="rounded-xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-5 space-y-1.5"
                    >
                      <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white flex items-center gap-2">
                        <span className="w-1.5 h-3.5 rounded-sm bg-[#E53935] shrink-0" aria-hidden="true" />
                        {item.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Closing Callout */}
        <div className="rounded-2xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#0B0B0B] shrink-0">
              <img
                src={SITE_CONFIG.brand.emblemSrc}
                alt={SITE_CONFIG.brand.enName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.16]"
              />
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
              {t.aboutPage.closingTitle}
            </h2>
          </div>

          <div className="space-y-3">
            {t.aboutPage.closingParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base text-neutral-700 dark:text-[#D4D4D4] leading-[1.8]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-2 space-y-1.5">
            <p className="font-display text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
              {t.aboutPage.closingPunchline}
            </p>
            <p className="inline-block font-display text-base sm:text-lg font-bold bg-gradient-to-r from-[#D32F2F] via-[#E53935] to-[#F4511E] dark:from-[#FF6B6B] dark:via-[#FF5252] dark:to-[#FF8A65] bg-clip-text text-transparent">
              {t.aboutPage.closingSubline}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home', 'download')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              {t.aboutPage.downloadLinkLabel}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'developer')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/[0.14] hover:border-neutral-400 dark:hover:border-white/30 text-neutral-900 dark:text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {t.aboutPage.developerLinkLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
