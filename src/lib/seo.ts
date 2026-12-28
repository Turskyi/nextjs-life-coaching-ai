import { Metadata } from 'next';
import { APP_NAME, SITE_URL } from '../../constants';

export type SupportedLang = 'en' | 'ua';

interface MetadataOptions {
  title: string;
  description: string;
  path: string; // e.g. '/', '/uk', '/what-is-life-coaching', '/uk/what-is-life-coaching'
  lang?: SupportedLang;
  noindex?: boolean;
}

export function getLanguageEquivalents(path: string): { enPath: string; ukPath: string } {
  const cleanPath = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;

  if (cleanPath === '/' || cleanPath === '/uk') {
    return { enPath: '/', ukPath: '/uk' };
  }

  if (cleanPath === '/what-is-life-coaching' || cleanPath === '/uk/what-is-life-coaching') {
    return { enPath: '/what-is-life-coaching', ukPath: '/uk/what-is-life-coaching' };
  }

  if (cleanPath === '/life-coaching-questions' || cleanPath === '/uk/life-coaching-questions') {
    return { enPath: '/life-coaching-questions', ukPath: '/uk/life-coaching-questions' };
  }

  if (cleanPath === '/ai-life-coach' || cleanPath === '/uk/ai-life-coach') {
    return { enPath: '/ai-life-coach', ukPath: '/uk/ai-life-coach' };
  }

  if (cleanPath.startsWith('/uk/')) {
    return { enPath: '/', ukPath: cleanPath };
  }

  return { enPath: cleanPath, ukPath: '/uk' };
}

export function constructMetadata({
  title,
  description,
  path,
  lang = 'en',
  noindex = false,
}: MetadataOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '' : path}`;

  if (noindex) {
    return {
      metadataBase: new URL(SITE_URL),
      title,
      description,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  // Derive equivalent EN and UK paths for hreflang
  const { enPath, ukPath } = getLanguageEquivalents(path);

  const enUrl = `${SITE_URL}${enPath === '/' ? '' : enPath}`;
  const ukUrl = `${SITE_URL}${ukPath}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        uk: ukUrl,
        'x-default': enUrl,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: APP_NAME,
      locale: lang === 'ua' ? 'uk_UA' : 'en_US',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

// Structured data helpers
export function generateWebSiteJsonLd(lang: SupportedLang = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: APP_NAME,
    url: SITE_URL,
    description:
      lang === 'ua'
        ? 'Безкоштовний AI-коуч для постановки цілей, рефлексії та особистого розвитку.'
        : 'Free AI-powered life coaching app for setting goals, self-reflection, and personal growth.',
    inLanguage: lang === 'ua' ? 'uk' : 'en',
  };
}

export function generateWebApplicationJsonLd(lang: SupportedLang = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: APP_NAME,
    url: SITE_URL,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web, Android, iOS',
    description:
      lang === 'ua'
        ? 'AI-застосунок для лайф-коучингу, що допомагає визначати цілі та шукати власні рішення.'
        : 'AI-powered life-coaching app that helps users set personal goals and find their own answers through guided questions.',
    inLanguage: lang === 'ua' ? 'uk' : 'en',
  };
}

export function generateWebPageJsonLd({
  title,
  description,
  url,
  lang = 'en',
}: {
  title: string;
  description: string;
  url: string;
  lang?: SupportedLang;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: description,
    url: url,
    inLanguage: lang === 'ua' ? 'uk' : 'en',
    isPartOf: {
      '@type': 'WebSite',
      name: APP_NAME,
      url: SITE_URL,
    },
  };
}

export function generateBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateFaqJsonLd(
  faqs: { question: string; answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
