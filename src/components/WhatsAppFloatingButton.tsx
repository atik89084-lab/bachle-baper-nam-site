import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';

interface WhatsAppFloatingButtonProps {
  t: TranslationContent;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({ t }) => {
  const href = `${SITE_CONFIG.contact.whatsappLink}?text=${encodeURIComponent(
    t.floatingChat.prefillMessage
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Subtle outward ripple ring */}
      <span
        aria-hidden="true"
        className="wa-float-ring pointer-events-none absolute inset-0 rounded-full bg-[#16A34A]/35 dark:bg-[#22C55E]/35"
      />

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatingChat.ariaLabel}
        title={t.floatingChat.ariaLabel}
        className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 w-13 h-13 sm:w-auto sm:h-12 sm:px-5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs sm:text-sm shadow-[0_8px_24px_-4px_rgba(22,163,74,0.45)] hover:shadow-[0_12px_28px_-4px_rgba(22,163,74,0.65)] border border-white/25 transition-all duration-200 hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
      >
        {/* Smooth light sheen sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="relative w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.08c-.24.69-1.41 1.32-1.95 1.4-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.34.07.12.07.72-.17 1.41z" />
        </svg>
        <span className="relative hidden sm:inline whitespace-nowrap">
          {t.floatingChat.label}
        </span>
      </a>
    </div>
  );
};
