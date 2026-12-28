import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import { APP_NAME, SITE_URL } from '../../constants';
import { ThemeProvider } from './ThemeProvider';
import { headers } from 'next/headers';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Life Coaching App - AI Life Coach for Your Goals | ${APP_NAME}`,
    template: `%s | ${APP_NAME}`,
  },
  description:
    'Discover your true potential with our AI-powered life-coaching app. Set and achieve your goals with personalized guidance and insightful questions.',
  openGraph: {
    type: 'website',
    siteName: APP_NAME,
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: APP_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: APP_NAME,
    description:
      'Set and achieve your goals with personalized guidance and insightful questions.',
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = headers();
  const pathname = headersList.get('x-pathname') || '';
  const lang = pathname.startsWith('/uk') ? 'uk' : 'en';

  return (
    <ClerkProvider>
      <html lang={lang}>
        <head>
          {/* Google tag (gtag.js) */}
          <script
            async
            src="https://www.googletagmanager.com/gtag/js?id=G-Y6H089C29H"
          ></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());

                gtag('config', 'G-Y6H089C29H');
              `,
            }}
          ></script>
        </head>
        <body className={inter.className}>
          <ThemeProvider attribute="class">{children}</ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
