import Link from 'next/link';
import Image from 'next/image';
import { APP_NAME } from '../../constants';
import LanguageSwitcher from './LanguageSwitcher';

interface FooterProps {
  lang?: 'en' | 'ua';
  currentPath?: string;
}

export default function Footer({ lang = 'en', currentPath = '/' }: FooterProps) {
  const isUa = lang === 'ua';
  const prefix = isUa ? '/uk' : '';

  return (
    <footer className="w-full border-t border-border bg-background py-8 px-4 mt-12 text-sm text-muted-foreground">
      <div className="container mx-auto flex flex-col items-center gap-6">
        <nav className="flex flex-wrap justify-center gap-4 md:gap-8">
          <Link
            href={isUa ? '/uk' : '/'}
            className="hover:text-foreground transition underline-offset-4 hover:underline"
          >
            {isUa ? 'Головна' : 'Home'}
          </Link>
          <Link
            href={`${prefix}/what-is-life-coaching`}
            className="hover:text-foreground transition underline-offset-4 hover:underline"
          >
            {isUa ? 'Що таке лайф-коучинг' : 'What Is Life Coaching'}
          </Link>
          <Link
            href={`${prefix}/life-coaching-questions`}
            className="hover:text-foreground transition underline-offset-4 hover:underline"
          >
            {isUa ? 'Запитання для коучингу' : 'Life Coaching Questions'}
          </Link>
          <Link
            href={`${prefix}/ai-life-coach`}
            className="hover:text-foreground transition underline-offset-4 hover:underline"
          >
            {isUa ? 'AI лайф-коуч' : 'AI Life Coach'}
          </Link>
          <Link
            href="/privacy"
            className="hover:text-foreground transition underline-offset-4 hover:underline"
          >
            {isUa ? 'Конфіденційність' : 'Privacy Policy'}
          </Link>
          <Link
            href="/support"
            className="hover:text-foreground transition underline-offset-4 hover:underline"
          >
            {isUa ? 'Підтримка' : 'Support'}
          </Link>
          <Link
            href="/about"
            className="hover:text-foreground transition underline-offset-4 hover:underline"
          >
            {isUa ? 'Про сервіс' : 'About'}
          </Link>
        </nav>

        <LanguageSwitcher currentLang={lang} currentPath={currentPath} />

        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-center">
          <span className="text-xs text-muted-foreground font-medium">
            {isUa
              ? `Завантажити застосунок ${APP_NAME}®`
              : `Download the ${APP_NAME}® App`}
          </span>
          <div className="flex items-center gap-3">
            <a
              href="https://play.google.com/store/apps/details?id=com.turskyi.lifecoach"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get it on Google Play"
            >
              <Image
                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                alt="Get it on Google Play"
                width={135}
                height={40}
                className="h-10 w-auto"
              />
            </a>
            <a
              href="https://apps.apple.com/ca/app/life-coaching-ai/id6743688857"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download on the App Store"
            >
              <Image
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
