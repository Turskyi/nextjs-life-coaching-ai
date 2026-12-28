'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getLanguageEquivalents } from '@/lib/seo';

interface LanguageSwitcherProps {
  currentLang?: 'en' | 'ua';
  currentPath?: string;
  className?: string;
}

export default function LanguageSwitcher({
  currentLang: initialLang,
  currentPath: propPath,
  className = '',
}: LanguageSwitcherProps) {
  const pathname = usePathname() || propPath || '/';
  const isPathUa = pathname.startsWith('/uk');

  const [lang, setLang] = useState<'en' | 'ua'>(() => {
    if (pathname === '/goals') {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('preferred_language') as 'en' | 'ua' | null;
        if (stored === 'ua' || stored === 'en') return stored;
      }
      if (initialLang) return initialLang;
      return 'en';
    }
    return isPathUa ? 'ua' : 'en';
  });

  useEffect(() => {
    if (pathname === '/goals') {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('preferred_language') as 'en' | 'ua' | null;
        if (stored === 'ua' || stored === 'en') {
          setLang(stored);
        }
      }
    } else {
      setLang(isPathUa ? 'ua' : 'en');
    }
  }, [pathname, isPathUa]);

  const { enPath, ukPath } = getLanguageEquivalents(pathname);

  const handleLanguageClick = (targetLang: 'en' | 'ua', e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('preferred_language', targetLang);
        document.cookie = `preferred_language=${targetLang}; path=/; max-age=31536000`;
        window.dispatchEvent(new Event('languageChange'));
      } catch (err) {
        // ignore storage errors
      }
    }
    setLang(targetLang);

    // On /goals or when paths are identical, prevent full page reload
    if (pathname === '/goals' || enPath === ukPath) {
      e.preventDefault();
    }
  };

  return (
    <div className={`inline-flex items-center gap-1.5 text-sm font-medium ${className}`}>
      {lang === 'en' ? (
        <span className="font-bold text-foreground" aria-current="true">
          EN
        </span>
      ) : (
        <a
          href={enPath}
          onClick={(e) => handleLanguageClick('en', e)}
          className="text-muted-foreground hover:text-foreground transition underline-offset-4 hover:underline"
        >
          EN
        </a>
      )}

      <span className="text-muted-foreground/50 select-none">|</span>

      {lang === 'ua' ? (
        <span className="font-bold text-foreground" aria-current="true">
          УК
        </span>
      ) : (
        <a
          href={ukPath}
          onClick={(e) => handleLanguageClick('ua', e)}
          className="text-muted-foreground hover:text-foreground transition underline-offset-4 hover:underline"
        >
          УК
        </a>
      )}
    </div>
  );
}
