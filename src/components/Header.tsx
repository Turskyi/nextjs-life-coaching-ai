import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo-no-bg.png';
import { APP_NAME } from '../../constants';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from '@/components/LanguageSwitcher';

interface HeaderProps {
  lang?: 'en' | 'ua';
  currentPath?: string;
}

export default function Header({ lang = 'en', currentPath = '/' }: HeaderProps) {
  const isUa = lang === 'ua';
  const homeUrl = isUa ? '/uk' : '/';

  return (
    <header className="border-b bg-card/50 backdrop-blur sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href={homeUrl} className="flex items-center gap-3 group">
          <Image
            src={logo}
            alt={`${APP_NAME} ${isUa ? 'логотип' : 'logo'}`}
            width={40}
            height={40}
            className="transition group-hover:scale-105"
          />
          <span className="font-bold text-lg tracking-tight">{APP_NAME}</span>
        </Link>
        <div className="flex items-center gap-4">
          <LanguageSwitcher currentLang={lang} currentPath={currentPath} className="mr-1 sm:mr-2" />
          <Button size="sm" asChild>
            <Link href="/goals">{isUa ? 'Переглянути цілі' : 'View Goals'}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
