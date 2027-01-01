/**
 * ============================================================================
 * BACHLE BAPER NAM (বাঁচলে বাপের নাম) — SITE CONFIGURATION
 * ============================================================================
 * Edit any value below directly to update download links, game metadata,
 * screenshots, legal dates, or contact details.
 */

export type Language = 'bn' | 'en';
export type ThemeMode = 'light' | 'dark';
export type PageRoute = 'home' | 'about' | 'terms' | 'privacy' | 'contact';

export interface ScreenshotItem {
  id: string;
  src: string;
  title: Record<Language, string>;
  caption: Record<Language, string>;
}

export const SITE_CONFIG = {
  brand: {
    bnName: 'বাঁচলে বাপের নাম',
    enName: 'BACHLE BAPER NAM',
    emblemSrc: './assets/aistudio/1798358281820_19896c4b.jpg',
    copyrightYear: '2026',
  },

  developer: {
    bnName: 'মোঃ আতিক রহমান',
    enName: 'Md. Atik Rahman',
    bnTitle: 'গেম ডেভেলপার ও নির্মাতা',
    enTitle: 'Game Developer & Creator',
    portraitSrc: './assets/aistudio/Screenshot_20261224-120434_f7b29852.jpg',
    portraitIsCroppedScreenshot: true,
  },

  download: {
    /**
     * Direct APK file bundled in `public/downloads/bachle-baper-nam.apk`.
     * Replace the file or update `apkUrl` when publishing a newer build.
     */
    apkUrl: './downloads/bachle-baper-nam.apk',
    isConfigured: true,
    version: {
      bn: 'v1.0',
      en: 'v1.0',
    },
    size: {
      bn: '১৭.৯ MB',
      en: '17.9 MB',
    },
    compatibility: {
      bn: 'Android 6.0+ (API 23+)',
      en: 'Android 6.0+ (API 23+)',
    },
  },

  contact: {
    /** Replace with your official email address when ready */
    emailPlaceholder: 'your-email@example.com',
    isEmailConfigured: false,
    /**
     * Optional third-party form endpoint (e.g., Formspree URL).
     * Leave empty '' when no backend/form service is connected.
     */
    formEndpoint: '',
    whatsappNumber: '01631331043',
    whatsappLink: 'https://wa.me/8801631331043',
    telegramHandle: '@Atik2221',
    telegramLink: 'https://t.me/Atik2221',
  },

  legal: {
    effectiveDate: {
      bn: '৩১ ডিসেম্বর ২০২৬',
      en: '31 December 2026',
    },
    lastUpdated: {
      bn: '৩১ ডিসেম্বর ২০২৬',
      en: '31 December 2026',
    },
  },

  screenshots: [
    {
      id: 'menu-screen',
      src: './assets/aistudio/IMG_20261231_181938_485_2b4d2902.jpg',
      title: {
        bn: 'গেমের মূল মেনু ও প্রোগ্রেস',
        en: 'Main Menu & Progress Screen',
      },
      caption: {
        bn: 'মোট মৃত্যু, অতিক্রান্ত লেভেল, সাউন্ড ও বাংলা ভয়েস কন্ট্রোলসহ মূল মেনু।',
        en: 'Main hub featuring total deaths counter, cleared levels, sound, and Bangla voice toggle.',
      },
    },
    {
      id: 'level-3',
      src: './assets/aistudio/IMG_20261231_181955_769_5e25a388.jpg',
      title: {
        bn: 'লেভেল ৩ — প্ল্যাটফর্ম চ্যালেঞ্জ',
        en: 'Level 3 — Platform Challenge',
      },
      caption: {
        bn: 'সহজ মনে হওয়া প্ল্যাটফর্মের আড়ালেও লুকিয়ে থাকে অপ্রত্যাশিত ফাঁদ।',
        en: 'Even straightforward-looking platforms can conceal sudden timing traps.',
      },
    },
    {
      id: 'level-10',
      src: './assets/aistudio/IMG_20261231_182008_852_b19fa2c0.jpg',
      title: {
        bn: 'লেভেল ১০ — স্পাইক ও লেজার ফাঁদ',
        en: 'Level 10 — Spikes & Barrier Traps',
      },
      caption: {
        bn: 'ঝুলন্ত কাঁটা, লাল লেজার বাধা আর গভীর গর্ত পেরিয়ে টিকে থাকার পরীক্ষা।',
        en: 'Navigate hanging spike blocks, red barriers, and sudden pitfalls with precision.',
      },
    },
    {
      id: 'level-select',
      src: './assets/aistudio/IMG_20261231_210605_708_ed2d43a6.jpg',
      title: {
        bn: 'লেভেল সিলেক্ট — ১ থেকে ৩০ ধাপ',
        en: 'Level Select — Stages 1 to 30',
      },
      caption: {
        bn: 'প্রতিটি লেভেল অতিক্রম করলে পরের তালা খুলে যায়, সাথে সামনে আরও নতুন লেভেল আসছে।',
        en: 'Clearing a stage unlocks the next challenge across 30 levels, with more stages on the way.',
      },
    },
  ] as ScreenshotItem[],
};
