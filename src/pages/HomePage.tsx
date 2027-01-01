import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Brain,
  Download,
  Gamepad2,
  HeartPulse,
  Info,
  Layers,
  Play,
  RotateCcw,
  Smartphone,
  Star,
  Volume2,
  Zap,
} from 'lucide-react';
import { Language, PageRoute, SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { PlayableMiniDemo } from '../components/PlayableMiniDemo';
import { PlayStoreReviewsSection } from '../components/PlayStoreReviewsSection';
import { FaqSection } from '../components/FaqSection';

interface HomePageProps {
  lang: Language;
  t: TranslationContent;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  'deadly-traps': <AlertTriangle className="w-5 h-5 text-[#E53935]" aria-hidden="true" />,
  'challenging-levels': <Layers className="w-5 h-5 text-[#E53935]" aria-hidden="true" />,
  'mind-games': <Brain className="w-5 h-5 text-[#E53935]" aria-hidden="true" />,
  'unexpected-trolls': <Zap className="w-5 h-5 text-[#E53935]" aria-hidden="true" />,
};

const MECHANIC_ICONS: Record<string, React.ReactNode> = {
  'touch-controls': <Gamepad2 className="w-4 h-4 text-[#E53935]" aria-hidden="true" />,
  'life-death-hud': <HeartPulse className="w-4 h-4 text-[#E53935]" aria-hidden="true" />,
  'bangla-voice': <Volume2 className="w-4 h-4 text-[#E53935]" aria-hidden="true" />,
  'level-select': <RotateCcw className="w-4 h-4 text-[#E53935]" aria-hidden="true" />,
};

export const HomePage: React.FC<HomePageProps> = ({ lang, t, onNavigate }) => {
  const [showDownloadNotice, setShowDownloadNotice] = useState(false);
  const [showPlayStoreNotice, setShowPlayStoreNotice] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadClick = () => {
    setShowPlayStoreNotice(false);
    if (SITE_CONFIG.download.apkUrl && SITE_CONFIG.download.isConfigured) {
      const link = document.createElement('a');
      link.href = SITE_CONFIG.download.apkUrl;
      link.setAttribute('download', 'bachle-baper-nam.apk');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setShowDownloadNotice((prev) => !prev);
    }
  };

  const handlePlayStoreBadgeClick = () => {
    setShowDownloadNotice(false);
    setShowPlayStoreNotice((prev) => !prev);
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 overflow-hidden bg-white dark:bg-[#0B0B0B] game-grid-bg transition-colors duration-200">
        {/* Subtle crimson atmospheric accent — Light mode */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block dark:hidden"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 75% 20%, rgba(229,57,53,0.08) 0%, rgba(255,255,255,0.65) 58%, #FFFFFF 100%)',
          }}
        />
        {/* Subtle crimson atmospheric accent — Dark mode */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden dark:block"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 75% 20%, rgba(229,57,53,0.14) 0%, rgba(11,11,11,0.4) 55%, #0B0B0B 100%)',
          }}
        />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium text-neutral-600 dark:text-[#A3A3A3]">
                <span>{t.hero.categoryLine}</span>
                <span className="px-2.5 py-0.5 rounded-md bg-red-50 dark:bg-[#E53935]/15 border border-red-200/80 dark:border-[#E53935]/30 text-red-700 dark:text-[#FF7875] font-semibold">
                  {t.hero.subtitleBrand}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.12]">
                  {t.hero.title}
                </h1>
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-1.5 h-6 sm:h-7 rounded-full bg-gradient-to-b from-[#E53935] to-[#FB8C00]" aria-hidden="true" />
                  <p className="font-display text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-[#D32F2F] via-[#E53935] to-[#F4511E] dark:from-[#FF6B6B] dark:via-[#FF5252] dark:to-[#FF8A65] bg-clip-text text-transparent">
                    {t.hero.tagline}
                  </p>
                </div>
              </div>

              <p className="text-base sm:text-lg text-neutral-600 dark:text-[#B3B3B3] max-w-xl leading-relaxed">
                {t.hero.supportingText}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('demo')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-semibold text-sm sm:text-base transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap min-h-[48px] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E53935]"
                >
                  <Play className="w-4 h-4 fill-white" aria-hidden="true" />
                  {t.hero.demoBtn}
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('download')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-50 hover:bg-neutral-100 dark:bg-[#141414] dark:hover:bg-[#1B1B1B] border border-neutral-300 dark:border-white/[0.14] hover:border-neutral-400 dark:hover:border-white/30 text-neutral-900 dark:text-white font-medium text-sm sm:text-base transition-all duration-150 cursor-pointer whitespace-nowrap min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E53935]"
                >
                  <Download className="w-4 h-4 text-[#E53935]" aria-hidden="true" />
                  {t.hero.downloadBtn}
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('about-game')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-50 hover:bg-neutral-100 dark:bg-[#141414] dark:hover:bg-[#1B1B1B] border border-neutral-300 dark:border-white/[0.14] hover:border-neutral-400 dark:hover:border-white/30 text-neutral-900 dark:text-white font-medium text-sm sm:text-base transition-all duration-150 cursor-pointer whitespace-nowrap min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E53935]"
                >
                  {t.hero.exploreBtn}
                  <ArrowDown className="w-4 h-4 text-neutral-500 dark:text-[#A3A3A3]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Hero Focal Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/95 dark:bg-[#141414]/95 border border-neutral-200 dark:border-white/[0.1] shadow-sm dark:shadow-none p-6 sm:p-8 flex flex-col items-center text-center gap-6">
                <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full overflow-hidden border-2 border-[#E53935]/40 bg-neutral-100 dark:bg-[#0B0B0B]">
                  <img
                    src={SITE_CONFIG.brand.emblemSrc}
                    alt={SITE_CONFIG.brand.enName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-[1.16]"
                  />
                </div>

                <div className="space-y-1">
                  <p className="font-display font-bold text-lg text-neutral-950 dark:text-white">
                    {SITE_CONFIG.brand.bnName}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-[#8E8E8E]">
                    {t.hero.visualCaption}
                  </p>
                </div>

                {/* Compact gameplay screen preview strip */}
                <button
                  type="button"
                  onClick={() => scrollToSection('screenshots')}
                  className="w-full pt-4 border-t border-neutral-200 dark:border-white/[0.08] flex items-center justify-between gap-3 group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    {SITE_CONFIG.screenshots.slice(0, 3).map((shot) => (
                      <span
                        key={shot.id}
                        className="w-9 h-14 rounded-md overflow-hidden border border-neutral-200 dark:border-white/[0.12] bg-neutral-100 dark:bg-[#0B0B0B] shrink-0"
                      >
                        <img
                          src={shot.src}
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-cover object-top"
                        />
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-neutral-600 group-hover:text-neutral-950 dark:text-[#A3A3A3] dark:group-hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap">
                    {t.hero.previewLabel}
                    <ArrowRight className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT THE GAME SECTION */}
      <section
        id="about-game"
        className="py-20 sm:py-24 border-t border-neutral-200 dark:border-white/[0.08] bg-white dark:bg-[#0B0B0B] transition-colors duration-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
                <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
                <span>{t.aboutGame.kicker}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
                {t.aboutGame.heading}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {t.aboutGame.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-neutral-700 dark:text-[#D4D4D4] leading-[1.75]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 hover:bg-red-100 dark:bg-[#E53935]/12 dark:hover:bg-[#E53935]/20 border border-red-200/80 dark:border-[#E53935]/25 text-sm font-semibold text-red-700 dark:text-[#FF7875] transition-colors cursor-pointer group"
                >
                  {t.aboutGame.readFullStory}
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GAME FEATURES SECTION */}
      <section
        id="features"
        className="py-20 sm:py-24 border-t border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-[#0E0E0E] transition-colors duration-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
              <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
              <span>{t.features.kicker}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
              {t.features.heading}
            </h2>
            <p className="text-base text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
              {t.features.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.features.items.map((feature) => (
              <div
                key={feature.id}
                className="group rounded-xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] hover:border-[#E53935]/50 shadow-xs dark:shadow-none p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-lg bg-neutral-100 dark:bg-[#1A1A1A] border border-neutral-200 dark:border-white/[0.08] flex items-center justify-center">
                    {FEATURE_ICONS[feature.id]}
                  </div>
                  <span className="text-xs font-semibold text-neutral-400 dark:text-[#737373] tabular-nums">
                    {feature.index}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white mb-2.5">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DETAILED GAMEPLAY: CONTROLS, TRAPS & SURVIVAL TIPS */}
      <section className="py-20 sm:py-24 border-t border-neutral-200 dark:border-white/[0.08] bg-white dark:bg-[#0B0B0B] transition-colors duration-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
              <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
              <span>{t.gameplayDetails.kicker}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
              {t.gameplayDetails.heading}
            </h2>
            <p className="text-base text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
              {t.gameplayDetails.subheading}
            </p>
          </div>

          <div className="space-y-5">
            <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
              {t.gameplayDetails.mechanicsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.gameplayDetails.mechanics.map((mech) => (
                <div
                  key={mech.id}
                  className="rounded-xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-5 space-y-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#1A1A1A] border border-neutral-200 dark:border-white/[0.08] flex items-center justify-center">
                    {MECHANIC_ICONS[mech.id]}
                  </div>
                  <h4 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                    {mech.title}
                  </h4>
                  <p className="text-sm text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
                    {mech.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6 border-t border-neutral-200 dark:border-white/[0.08]">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                {t.gameplayDetails.trapsTitle}
              </h3>
              <div className="divide-y divide-neutral-200 dark:divide-white/[0.08] border-y border-neutral-200 dark:border-white/[0.08]">
                {t.gameplayDetails.traps.map((trap) => (
                  <div key={trap.number} className="py-4 flex items-start gap-4">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-red-50 dark:bg-[#E53935]/15 border border-red-200/70 dark:border-[#E53935]/25 text-xs font-bold text-red-700 dark:text-[#FF7875] tabular-nums mt-0.5 shrink-0">
                      {trap.number}
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                        {trap.title}
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
                        {trap.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                {t.gameplayDetails.tipsTitle}
              </h3>
              <div className="rounded-2xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-6 space-y-5">
                {t.gameplayDetails.tips.map((tip) => (
                  <div key={tip.number} className="space-y-1.5">
                    <p className="text-sm font-semibold text-neutral-950 dark:text-white flex items-center gap-2">
                      <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-red-50 dark:bg-[#E53935]/15 border border-red-200/70 dark:border-[#E53935]/25 text-xs font-bold text-red-700 dark:text-[#FF7875] tabular-nums shrink-0">
                        {tip.number}
                      </span>
                      <span>{tip.title}</span>
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GAMEPLAY SCREENSHOTS */}
      <ScreenshotGallery lang={lang} t={t} />

      {/* 6. PLAYABLE LIVE MINI DEMO */}
      <PlayableMiniDemo t={t} />

      {/* 7. DOWNLOAD SECTION */}
      <section
        id="download"
        className="py-20 sm:py-24 border-t border-neutral-200 dark:border-white/[0.08] bg-white dark:bg-[#0B0B0B] transition-colors duration-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] shadow-xs dark:shadow-none p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
                  <Smartphone className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />
                  <span>{t.download.kicker}</span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
                  {t.download.heading}
                </h2>

                <p className="text-base text-neutral-600 dark:text-[#A3A3A3] leading-relaxed max-w-xl">
                  {t.download.subheading}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={handleDownloadClick}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-semibold text-sm sm:text-base transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap min-h-[52px] shadow-sm"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    {t.download.ctaButton}
                  </button>

                  {/* Official Google Play Coming Soon Badge */}
                  <button
                    type="button"
                    onClick={handlePlayStoreBadgeClick}
                    aria-expanded={showPlayStoreNotice}
                    className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-900 dark:bg-[#0B0B0B] dark:hover:bg-[#1B1B1B] border border-neutral-800 dark:border-white/[0.16] text-white transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap min-h-[52px] shadow-sm text-left"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        fill="#00D2FF"
                        d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.1l-.1.1z"
                      />
                      <path
                        fill="#00F076"
                        d="M16.2 15.6l-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1z"
                      />
                      <path
                        fill="#FF3A44"
                        d="M16.3 15.5L13.1 12.3 3.6 21.8c.3.4.9.4 1.6 0l11.1-6.3z"
                      />
                      <path
                        fill="#FFC800"
                        d="M16.3 8.5L5.2 2.2c-.7-.4-1.3-.4-1.6 0l9.5 9.5 3.2-3.2z"
                      />
                    </svg>
                    <span className="flex flex-col leading-tight">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                        {t.download.playStoreComingSoonEyebrow}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white">
                        {t.download.playStoreLabel}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('reviews')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-neutral-100 dark:bg-[#0B0B0B] dark:hover:bg-[#1B1B1B] border border-neutral-300 dark:border-white/[0.14] text-neutral-900 dark:text-white font-medium text-sm sm:text-base transition-all duration-150 cursor-pointer whitespace-nowrap min-h-[52px]"
                  >
                    <Star className="w-4 h-4 text-[#01875F] fill-[#01875F] dark:text-[#34D399] dark:fill-[#34D399]" aria-hidden="true" />
                    {t.nav.reviews}
                  </button>
                </div>

                {showPlayStoreNotice && (
                  <div
                    role="status"
                    className="rounded-xl bg-white dark:bg-[#1B1B1B] border border-emerald-200 dark:border-[#01875F]/35 p-4 flex items-start gap-3 text-sm text-neutral-700 dark:text-[#D4D4D4] leading-relaxed"
                  >
                    <Info
                      className="w-4 h-4 text-[#01875F] dark:text-[#34D399] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p>{t.download.playStoreNotice}</p>
                      <button
                        type="button"
                        onClick={() => scrollToSection('reviews')}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 dark:bg-[#01875F]/20 dark:hover:bg-[#01875F]/30 text-xs font-semibold text-[#01875F] dark:text-[#34D399] transition-colors cursor-pointer"
                      >
                        {t.nav.reviews} →
                      </button>
                    </div>
                  </div>
                )}

                {showDownloadNotice && (
                  <div
                    role="status"
                    className="rounded-xl bg-white dark:bg-[#1B1B1B] border border-neutral-200 dark:border-white/[0.12] p-4 flex items-start gap-3 text-sm text-neutral-700 dark:text-[#D4D4D4] leading-relaxed"
                  >
                    <Info
                      className="w-4 h-4 text-[#E53935] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p>{t.download.unconfiguredNotice}</p>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-red-50 hover:bg-red-100 dark:bg-[#E53935]/15 dark:hover:bg-[#E53935]/25 text-xs font-semibold text-red-700 dark:text-[#FF7875] transition-colors cursor-pointer"
                      >
                        {t.nav.contact} →
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl bg-white dark:bg-[#0B0B0B] border border-neutral-200 dark:border-white/[0.08] divide-y divide-neutral-200 dark:divide-white/[0.08]">
                  <div className="px-5 py-4 flex items-center justify-between gap-4 text-sm">
                    <span className="text-neutral-500 dark:text-[#8E8E8E]">
                      {t.download.specs.platformLabel}
                    </span>
                    <span className="font-medium text-neutral-950 dark:text-white">
                      {t.download.specs.platformValue}
                    </span>
                  </div>
                  <div className="px-5 py-4 flex items-center justify-between gap-4 text-sm">
                    <span className="text-neutral-500 dark:text-[#8E8E8E]">
                      {t.download.specs.versionLabel}
                    </span>
                    <span className="font-medium text-neutral-950 dark:text-white tabular-nums text-right">
                      {SITE_CONFIG.download.version[lang]}
                    </span>
                  </div>
                  <div className="px-5 py-4 flex items-center justify-between gap-4 text-sm">
                    <span className="text-neutral-500 dark:text-[#8E8E8E]">
                      {t.download.specs.sizeLabel}
                    </span>
                    <span className="font-medium text-neutral-950 dark:text-white tabular-nums text-right">
                      {SITE_CONFIG.download.size[lang]}
                    </span>
                  </div>
                  <div className="px-5 py-4 flex items-center justify-between gap-4 text-sm">
                    <span className="text-neutral-500 dark:text-[#8E8E8E]">
                      {t.download.specs.compatLabel}
                    </span>
                    <span className="font-medium text-neutral-950 dark:text-white tabular-nums text-right">
                      {SITE_CONFIG.download.compatibility[lang]}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-neutral-500 dark:text-[#8E8E8E] leading-relaxed">
                  {t.download.installNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PLAY STORE RATINGS & REVIEWS */}
      <PlayStoreReviewsSection lang={lang} t={t} />

      {/* 8. DEVELOPER INTRODUCTION — SPECIAL SECTION */}
      <section
        id="developer"
        className="py-20 sm:py-28 border-t border-neutral-200 dark:border-white/[0.08] bg-white dark:bg-[#0B0B0B] transition-colors duration-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
              <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
              <span>{t.developer.kicker}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white">
              {t.developer.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.1] shadow-xs dark:shadow-none p-4 space-y-4">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-neutral-100 dark:bg-[#0B0B0B] border border-neutral-200 dark:border-white/[0.08]">
                  {SITE_CONFIG.developer.portraitIsCroppedScreenshot ? (
                    <img
                      src={SITE_CONFIG.developer.portraitSrc}
                      alt={t.developer.name}
                      referrerPolicy="no-referrer"
                      className="absolute left-0 w-full max-w-none h-auto"
                      style={{ top: '-62.5%' }}
                    />
                  ) : (
                    <img
                      src={SITE_CONFIG.developer.portraitSrc}
                      alt={t.developer.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="px-1 space-y-1">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
                    {t.developer.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-[#A3A3A3]">
                    {t.developer.role}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-5 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-neutral-900 dark:text-white">
                  <Smartphone className="w-4 h-4 text-[#E53935]" aria-hidden="true" />
                  <span>{t.developer.highlightLabel}</span>
                </div>
                <p className="text-sm text-neutral-600 dark:text-[#B3B3B3] leading-relaxed">
                  {t.developer.highlightText}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-4">
                {t.developer.storyParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base sm:text-[17px] text-neutral-700 dark:text-[#D4D4D4] leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-neutral-200 dark:border-white/[0.08]">
                <p className="font-display italic text-base sm:text-lg text-neutral-950 dark:text-white">
                  {t.developer.signature}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-neutral-200 dark:border-white/[0.08] space-y-6">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white">
              {t.developer.processTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.developer.processSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-5 space-y-2.5"
                >
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-red-50 dark:bg-[#E53935]/15 border border-red-200/70 dark:border-[#E53935]/25 text-xs font-bold text-red-700 dark:text-[#FF7875] tabular-nums">
                    {item.step}
                  </span>
                  <h4 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <FaqSection t={t} />
    </div>
  );
};
