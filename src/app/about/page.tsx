import { H1 } from '@/components/ui/H1';
import { H2 } from '@/components/ui/H2';
import { Metadata } from 'next';
import { APP_NAME, DEVELOPER_DOMAIN } from '../../../constants';
import Link from 'next/link';
import Image from 'next/image';
import logo from '../../assets/logo.png';
import screenshot1 from '../../../screenshots/screen1.png';
import screenshot2 from '../../../screenshots/screen2.png';
import screenshot3 from '../../../screenshots/screen3.png';
import screenshot4 from '../../../screenshots/screen4.png';
import screenshot5 from '../../../screenshots/screen5.png';
import Footer from '@/components/Footer';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `About | ${APP_NAME}`,
  description: `Learn about ${APP_NAME}, a free AI-powered app that helps you explore your goals, find direction, and gain clarity.`,
  path: '/about',
  lang: 'en',
});

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background">
      <section className="space-y-6">
        <div className="flex justify-start px-1 absolute left-1 top-2 sm:left-4 sm:top-4 sm:px-8">
          <Link href="/">
            <Image
              src={logo}
              alt={`${APP_NAME} Logo`}
              width={50}
              height={50}
              className="rounded-full transition hover:opacity-80"
            />
          </Link>
        </div>
        <div className="container mx-auto p-4 mt-6 space-y-6 pt-4 sm:pt-0 max-w-4xl">
          <div className="space-y-3 mt-8">
            <H1>Welcome to {APP_NAME}</H1>
            <p className="text-lg text-muted-foreground">
              Life-Coaching AI is a free, private, and AI-powered app that helps
              you explore your goals, find direction, and gain clarity - whether
              you feel stuck, uncertain, or simply curious about your next step in
              life.
            </p>
          </div>

          <div className="space-y-4">
            <H2>Why Use Life-Coaching AI?</H2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>🧠 Chat with a professional-style AI life coach</li>
              <li>📝 Set and track your personal goals privately</li>
              <li>🔒 Chat anonymously — no account required</li>
              <li>📌 AI remembers your goals if you log in</li>
              <li>🧹 One-tap account + data deletion for full control</li>
              <li>🌑 Calm, dark-mode-first interface</li>
              <li>🌍 Full English and Ukrainian language support</li>
            </ul>
          </div>

          <div className="space-y-4">
            <H2>App Screenshots</H2>
            <p className="text-muted-foreground">
              Here’s what you can expect inside the app:
            </p>
            <div className="flex justify-center overflow-x-auto py-2">
              <div className="flex w-max gap-2">
                <Image
                  src={screenshot1}
                  alt="App screenshot showing AI chat feature"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
                <Image
                  src={screenshot2}
                  alt="App screenshot showing goal setting"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
                <Image
                  src={screenshot3}
                  alt="App screenshot showing goal management"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
                <Image
                  src={screenshot4}
                  alt="App screenshot showing anonymous chat"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
                <Image
                  src={screenshot5}
                  alt="App screenshot showing settings and privacy options"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <H2>Resources & Guides</H2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <Link href="/what-is-life-coaching" className="text-primary underline font-medium">
                  What Is Life Coaching? How It Works
                </Link>
              </li>
              <li>
                <Link href="/life-coaching-questions" className="text-primary underline font-medium">
                  Life Coaching Questions for Goals and Reflection
                </Link>
              </li>
              <li>
                <Link href="/ai-life-coach" className="text-primary underline font-medium">
                  AI Life Coach Features & Guide
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-primary underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-primary underline">
                  Support Page
                </Link>
              </li>
              <li>
                <a
                  href={`https://${DEVELOPER_DOMAIN}/#/support`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline"
                >
                  Developer Support
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4 pt-2">
            <H2>Ready to Get Started?</H2>
            <p className="text-md text-muted-foreground">
              Explore Life-Coaching AI today and start your journey toward more
              clarity, confidence, and direction in life - one message at a time.
            </p>
          </div>
        </div>
      </section>
      <Footer lang="en" />
    </div>
  );
}
