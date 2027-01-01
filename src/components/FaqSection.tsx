import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface FaqSectionProps {
  t: TranslationContent;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ t }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 border-t border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-[#0E0E0E] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
              <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
              <span>{t.faq.kicker}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
              {t.faq.heading}
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
              {t.faq.subheading}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-neutral-200 dark:divide-white/[0.08] border-y border-neutral-200 dark:border-white/[0.08]">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E53935]"
                  >
                    <span className="text-base font-medium text-neutral-900 dark:text-white group-hover:text-[#E53935] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-neutral-500 dark:text-[#A3A3A3] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E53935]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-neutral-600 dark:text-[#B3B3B3] leading-relaxed whitespace-pre-line">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
