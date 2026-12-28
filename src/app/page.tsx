import logo from '@/assets/logo-no-bg.png';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { APP_NAME } from '../../constants';
import { auth } from '@clerk/nextjs/server';
import AnonymousAIChatButton from '@/components/AnonymousAiChatButton';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  constructMetadata,
  generateFaqJsonLd,
  generateWebApplicationJsonLd,
  generateWebSiteJsonLd,
} from '@/lib/seo';
import { Metadata } from 'next';

const GOALS_PATH = '/goals';

export const metadata: Metadata = constructMetadata({
  title: `Life Coaching App - AI Life Coach for Your Goals | ${APP_NAME}`,
  description:
    'Free AI life coach app to set goals, reflect weekly, and gain clarity with empathetic coaching questions. Available online, Android, and iOS.',
  path: '/',
  lang: 'en',
});

const HOME_FAQS = [
  {
    question: 'What is Life-Coaching AI?',
    answer:
      'Life-Coaching AI is a free app designed to guide you through powerful life coaching questions, goal tracking, and confidential AI coaching conversations.',
  },
  {
    question: 'How does the AI life coach work?',
    answer:
      'The AI coach asks open-ended, non-directive coaching questions based on established coaching principles to help you uncover your own answers and clarify your path.',
  },
  {
    question: 'Is Life-Coaching AI free to use?',
    answer:
      'Yes, you can use the anonymous AI chat and explore coaching questions completely free without creating an account.',
  },
  {
    question: 'Is life coaching a substitute for therapy?',
    answer:
      'No. Life coaching focuses on future goals, personal growth, and action strategies. It is not therapy, medical treatment, or mental health crisis care.',
  },
];

export default function Home() {
  const { userId } = auth();

  if (userId) redirect(GOALS_PATH);

  const webSiteJsonLd = generateWebSiteJsonLd('en');
  const webAppJsonLd = generateWebApplicationJsonLd('en');
  const faqJsonLd = generateFaqJsonLd(HOME_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="flex min-h-screen flex-col justify-between gap-10">
        <Header lang="en" currentPath="/" />

        {/* Hero Section */}
        <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-4 text-center py-12">
          <div className="flex items-center gap-4">
            <Image src={logo} alt={`${APP_NAME} logo`} width={200} height={200} priority />
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
              {APP_NAME}
            </h1>
          </div>
          <p className="max-w-prose text-center text-lg text-muted-foreground">
            Discover your true potential with AI-powered life-coaching app. Set
            and achieve your goals with personalized guidance and insightful
            questions designed to help you find your own answers.
          </p>
          <Button size="lg" className="w-80 h-12 text-base font-semibold" asChild>
            <Link href={GOALS_PATH}>View Goals</Link>
          </Button>
          <p className="text-muted-foreground">or</p>
          <AnonymousAIChatButton />
        </div>

        {/* Crawlable SEO Sections */}
        <div className="container mx-auto max-w-4xl px-4 space-y-16">
          {/* Section 1: What Life Coaching Is */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              What Is Life Coaching?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Life coaching is a collaborative, action-oriented process focused on helping individuals bridge the gap between where they are today and where they want to be. Unlike consulting or advice-giving, life coaching assumes that you hold the wisdom and answers to your own life questions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Through thoughtful reflection and purposeful questions, coaching helps you define your vision, identify obstacles, build empowering habits, and construct concrete steps toward personal and professional fulfillment. Read our guide on{' '}
              <Link href="/what-is-life-coaching" className="text-primary underline font-medium">
                what life coaching is and how it works
              </Link>{' '}
              to explore the framework in detail.
            </p>
          </section>

          {/* Section 2: How This App Works */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              How Life-Coaching AI Works
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm space-y-2">
                <h3 className="text-lg font-semibold">1. Powerful Questions</h3>
                <p className="text-sm text-muted-foreground">
                  Access structured coaching questions designed to prompt deep self-reflection, clarify values, and spark new perspectives.
                </p>
              </div>
              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm space-y-2">
                <h3 className="text-lg font-semibold">2. Goal Setting & Tracking</h3>
                <p className="text-sm text-muted-foreground">
                  Formulate SMART goals and break large ambitions down into structured, actionable weekly milestones.
                </p>
              </div>
              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm space-y-2">
                <h3 className="text-lg font-semibold">3. Interactive AI Chat</h3>
                <p className="text-sm text-muted-foreground">
                  Engage with an empathetic AI coach that listens, asks reflective follow-up questions, and helps you stay focused on your goals.
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Learn more about how the AI assistant functions in our{' '}
              <Link href="/ai-life-coach" className="text-primary underline font-medium">
                AI Life Coach guide
              </Link>.
            </p>
          </section>

          {/* Section 3: Topics It Helps With */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Core Coaching Topics
            </h2>
            <p className="text-muted-foreground">
              Whether you are navigating career transitions or cultivating new personal habits, Life-Coaching AI provides tailored support for key areas of personal growth:
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 pt-2">
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <span className="font-semibold text-primary">🎯 Goal Clarification:</span>
                <span className="text-sm text-muted-foreground">Define precise, meaningful goals and break them into actionable daily steps.</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <span className="font-semibold text-primary">⚡ Habit Building:</span>
                <span className="text-sm text-muted-foreground">Establish consistent routines and overcome procrastination through structured reflection.</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <span className="font-semibold text-primary">💼 Career Progress:</span>
                <span className="text-sm text-muted-foreground">Evaluate career moves, clarify professional priorities, and navigate workplace challenges.</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <span className="font-semibold text-primary">🧭 Decision Making:</span>
                <span className="text-sm text-muted-foreground">Weigh options thoughtfully when facing important choices or feeling stuck at a crossroads.</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30 col-span-full">
                <span className="font-semibold text-primary">🔄 Weekly Reflection:</span>
                <span className="text-sm text-muted-foreground">Review your weekly achievements, identify key lessons, and realign your energy for the week ahead.</span>
              </li>
            </ul>
            <p className="text-muted-foreground text-sm pt-2">
              Explore our curated library of{' '}
              <Link href="/life-coaching-questions" className="text-primary underline font-medium">
                life coaching questions for goals and reflection
              </Link>.
            </p>
          </section>

          {/* Section 4: Life Coaching vs Therapy */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Life Coaching vs. Therapy
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              While both coaching and therapy support personal development, they serve distinct purposes:
            </p>
            <div className="grid md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-xl border bg-card">
                <h3 className="font-semibold text-lg mb-2">Life Coaching</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Focuses primarily on the present and future. Coaching helps mentally healthy individuals clarify goals, design action plans, build accountability, and enhance performance across life domains.
                </p>
              </div>
              <div className="p-5 rounded-xl border bg-card">
                <h3 className="font-semibold text-lg mb-2">Psychotherapy</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Focuses on healing past emotional trauma, diagnosing and treating clinical mental health conditions, and resolving psychological distress with licensed healthcare professionals.
                </p>
              </div>
            </div>
          </section>

          {/* Honest Limits Notice */}
          <section className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-2">
            <h2 className="text-lg font-semibold text-amber-600 dark:text-amber-400">
              Important Scope & Safety Notice
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Life coaching is not therapy, medical care, or crisis intervention support. The AI life coach does not diagnose, treat, or manage health or clinical psychological conditions. If you are experiencing emotional crisis, severe distress, or require medical advice, please consult a qualified healthcare professional or contact emergency services immediately.
            </p>
          </section>

          {/* Section 5: Short FAQ */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {HOME_FAQS.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Call To Action */}
          <section className="text-center py-10 px-6 rounded-2xl bg-muted/50 border space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">
              Ready to Gain Clarity on Your Goals?
            </h2>
            <p className="max-w-xl mx-auto text-muted-foreground text-sm sm:text-base">
              Start exploring your goals and questions today. Use our free anonymous AI chat or sign in to save your personal goal progress.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button size="lg" className="w-full sm:w-auto px-8" asChild>
                <Link href={GOALS_PATH}>Get Started with Goals</Link>
              </Button>
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground underline">
                Read Privacy Policy
              </Link>
            </div>
          </section>
        </div>

        <Footer lang="en" currentPath="/" />
      </main>
    </>
  );
}
