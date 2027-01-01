import React from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { Language, PageRoute, SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';

interface PrivacyPageProps {
  lang: Language;
  t: TranslationContent;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ lang, t, onNavigate }) => {
  return (
    <div className="py-16 sm:py-24 bg-white dark:bg-[#0B0B0B] transition-colors duration-200">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-4 border-b border-neutral-200 dark:border-white/[0.08] pb-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-neutral-950 dark:text-[#A3A3A3] dark:hover:text-white transition-colors cursor-pointer mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {t.aboutPage.backHome}
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
            <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
            <span>{t.privacyPage.kicker}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {t.privacyPage.heading}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600 dark:text-[#A3A3A3]">
            <span className="font-medium text-neutral-900 dark:text-white">
              {t.privacyPage.subtitle}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              <span className="font-medium text-neutral-800 dark:text-[#D4D4D4]">
                {t.privacyPage.lastUpdatedLabel}
              </span>{' '}
              {SITE_CONFIG.legal.lastUpdated[lang]}
            </span>
          </div>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-white/[0.08]">
          {t.privacyPage.sections.map((section) => (
            <section key={section.number} className="py-7 first:pt-0 space-y-3.5">
              <h2 className="font-display text-lg sm:text-xl font-semibold text-neutral-950 dark:text-white flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-red-50 dark:bg-[#E53935]/15 border border-red-200/70 dark:border-[#E53935]/25 text-xs font-bold text-red-700 dark:text-[#FF7875] tabular-nums shrink-0">
                  {section.number}
                </span>
                <span>{section.title}</span>
              </h2>

              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-neutral-700 dark:text-[#C4C4C4] leading-[1.8]"
                >
                  {p}
                </p>
              ))}

              {section.bullets && (
                <ul className="space-y-2 pl-5 list-disc marker:text-[#E53935] text-sm sm:text-base text-neutral-700 dark:text-[#C4C4C4] leading-[1.75]">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.afterBullets &&
                section.afterBullets.map((p, aIdx) => (
                  <p
                    key={aIdx}
                    className="text-sm sm:text-base text-neutral-700 dark:text-[#C4C4C4] leading-[1.8]"
                  >
                    {p}
                  </p>
                ))}
            </section>
          ))}
        </div>

        {/* Project & Trust Summary Box */}
        <div className="rounded-2xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-neutral-900 dark:text-white">
              <ShieldCheck className="w-4 h-4 text-[#E53935]" aria-hidden="true" />
              <span>{t.privacyPage.trustStatement}</span>
            </div>
            <div className="space-y-0.5 text-sm text-neutral-700 dark:text-[#D4D4D4]">
              <p>
                <span className="text-neutral-500 dark:text-[#8E8E8E]">
                  {t.privacyPage.projectNameLabel}{' '}
                </span>
                <span className="font-semibold text-neutral-950 dark:text-white">
                  {t.privacyPage.projectNameValue}
                </span>
              </p>
              <p>
                <span className="text-neutral-500 dark:text-[#8E8E8E]">
                  {t.privacyPage.developerLabel}{' '}
                </span>
                <span className="font-semibold text-neutral-950 dark:text-white">
                  {t.privacyPage.developerValue}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            {t.privacyPage.contactButton}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
