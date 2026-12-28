'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Language, translations } from './translations';

export function useLanguage(): { lang: Language; t: typeof translations.en } {
  const pathname = usePathname();

  const [lang, setLang] = useState<Language>(() => {
    if (pathname?.startsWith('/uk')) return 'ua';
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('preferred_language');
      if (stored === 'ua' || stored === 'en') return stored as Language;
    }
    return 'en';
  });

  useEffect(() => {
    const handleLangChange = () => {
      if (pathname?.startsWith('/uk')) {
        setLang('ua');
        return;
      }
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('preferred_language');
        if (stored === 'ua' || stored === 'en') {
          setLang(stored as Language);
          return;
        }
      }
      setLang('en');
    };

    handleLangChange();
    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, [pathname]);

  return { lang, t: translations[lang] || translations.en };
}
