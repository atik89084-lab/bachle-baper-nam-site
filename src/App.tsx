import { useEffect, useState } from 'react';
import { Language, PageRoute, ThemeMode } from './config/siteConfig';
import { TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

const LANG_STORAGE_KEY = 'bbn_selected_lang';
const THEME_STORAGE_KEY = 'bbn_theme';

function parseHashRoute(): { page: PageRoute; section?: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return { page: 'home' };

  const clean = raw.replace(/^\//, '');
  if (clean === 'about') return { page: 'about' };
  if (clean === 'terms') return { page: 'terms' };
  if (clean === 'privacy') return { page: 'privacy' };
  if (clean === 'contact') return { page: 'contact' };

  if (
    ['about-game', 'features', 'screenshots', 'demo', 'download', 'reviews', 'developer', 'faq'].includes(
      clean
    )
  ) {
    return { page: 'home', section: clean };
  }

  return { page: 'home' };
}

function updateMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' || saved === 'bn' ? saved : 'bn';
    } catch {
      return 'bn';
    }
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute().page);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
    updateMetaContent('meta[name="theme-color"]', theme === 'dark' ? '#0B0B0B' : '#FFFFFF');
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }

    const pageTitle = t.meta.pageTitles[currentPage];
    const pageDesc = t.meta.pageDescriptions[currentPage];
    const currentUrl =
      window.location.origin + window.location.pathname + window.location.hash;

    document.documentElement.lang = lang;
    document.title = pageTitle;

    updateMetaContent('meta[name="description"]', pageDesc);
    updateMetaContent('meta[property="og:title"]', pageTitle);
    updateMetaContent('meta[property="og:description"]', pageDesc);
    updateMetaContent('meta[property="og:locale"]', lang === 'bn' ? 'bn_BD' : 'en_US');
    updateMetaContent('meta[name="twitter:title"]', pageTitle);
    updateMetaContent('meta[name="twitter:description"]', pageDesc);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', currentUrl);
    }

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', currentUrl);
  }, [lang, currentPage, t]);

  useEffect(() => {
    const initial = parseHashRoute();
    if (initial.section) {
      setTimeout(() => {
        document.getElementById(initial.section!)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }

    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentPage(parsed.page);
      if (parsed.section) {
        setTimeout(() => {
          document.getElementById(parsed.section!)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);

    if (page === 'home' && sectionId) {
      window.history.replaceState(null, '', `#${sectionId}`);
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else if (page === 'home') {
      window.history.replaceState(null, '', '#/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.history.replaceState(null, '', `#/${page}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 dark:bg-[#0B0B0B] dark:text-white transition-colors duration-200">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        t={t}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage lang={lang} t={t} onNavigate={handleNavigate} />
        )}
        {currentPage === 'about' && (
          <AboutPage t={t} onNavigate={handleNavigate} />
        )}
        {currentPage === 'terms' && (
          <TermsPage lang={lang} t={t} onNavigate={handleNavigate} />
        )}
        {currentPage === 'privacy' && (
          <PrivacyPage lang={lang} t={t} onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact' && (
          <ContactPage lang={lang} t={t} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} t={t} />
      <WhatsAppFloatingButton t={t} />
    </div>
  );
}
