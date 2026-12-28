import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo-no-bg.png';
import { APP_NAME, SITE_URL } from '../../../constants';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import {
  constructMetadata,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
  generateWebPageJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `AI Life Coach - Coaching Questions and Goals | ${APP_NAME}`,
  description:
    'Discover how an AI life coach helps you clarify goals, ask insightful daily reflection questions, keep track of personal progress, and maintain focus.',
  path: '/ai-life-coach',
  lang: 'en',
});

const AI_COACH_FAQS = [
  {
    question: 'How does an AI life coach differ from standard AI chat models?',
    answer:
      'Unlike general AI chatbots that produce long lectures or generic advice, Life-Coaching AI is configured to use empathetic, non-directive coaching methodologies. It listens, validates, and asks thoughtful follow-up questions to help you discover your own solutions.',
  },
  {
    question: 'Is my conversation with the AI life coach private?',
    answer:
      'Yes. You can chat anonymously without registering. If you create an account, your goals and session history remain private and can be deleted anytime with one tap.',
  },
  {
    question: 'Does the AI coach support both English and Ukrainian?',
    answer:
      'Yes. Life-Coaching AI fully supports seamless coaching interactions and prompt engineering in both English and Ukrainian.',
  },
  {
    question: 'What are the boundaries of the AI life coach?',
    answer:
      'The AI life coach is designed strictly for personal goal setting, habit building, and general self-reflection. It is not a therapist, doctor, or crisis helpline.',
  },
];

export default function AiLifeCoachPage() {
  const pageUrl = `${SITE_URL}/ai-life-coach`;
  const webPageJsonLd = generateWebPageJsonLd({
    title: `AI Life Coach - Coaching Questions and Goals | ${APP_NAME}`,
    description:
      'Discover how an AI life coach helps you clarify goals, ask insightful daily reflection questions, keep track of personal progress, and maintain focus.',
    url: pageUrl,
    lang: 'en',
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: SITE_URL },
    { name: 'AI Life Coach', url: pageUrl },
  ]);

  const faqJsonLd = generateFaqJsonLd(AI_COACH_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="min-h-screen flex flex-col justify-between bg-background">
        <header className="border-b bg-card/50 backdrop-blur sticky top-0 z-10">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src={logo}
                alt={`${APP_NAME} logo`}
                width={40}
                height={40}
                className="transition group-hover:scale-105"
              />
              <span className="font-bold text-lg tracking-tight">{APP_NAME}</span>
            </Link>
            <Button size="sm" asChild>
              <Link href="/goals">View Goals</Link>
            </Button>
          </div>
        </header>

        <main className="container mx-auto max-w-3xl px-4 py-10 flex-grow space-y-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:underline">Home</Link>
              </li>
              <li>/</li>
              <li className="text-foreground font-medium" aria-current="page">
                AI Life Coach
              </li>
            </ol>
          </nav>

          <article className="space-y-8">
            <header className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                AI Life Coach - Coaching Questions and Goals
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experience an intelligent, 24/7 coaching assistant designed to guide self-reflection, refine personal goals, and keep you focused on what matters most.
              </p>
            </header>

            {/* Section 1: What the AI Coach Does */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                What the AI Life Coach Does
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The AI Life Coach in Life-Coaching AI is built specifically around professional coaching principles. Unlike conversational chatbots that offer unprompted advice or lectures, our AI assistant focuses on active listening, empathetic acknowledgment, and asking exactly one powerful, open-ended question at a time.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By integrating directly with your saved goal list, the AI coach can reference your ongoing ambitions and help you connect daily actions to your overarching life vision. To learn more about the coaching model behind this approach, see our guide on{' '}
                <Link href="/what-is-life-coaching" className="text-primary underline font-medium">
                  what life coaching is and how it works
                </Link>.
              </p>
            </section>

            {/* Section 2: What a Session Looks Like */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                What an AI Coaching Session Looks Like
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                An AI coaching session is structured to fit seamlessly into your day:
              </p>
              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">1. Expressing Your Current Situation</h3>
                  <p className="text-sm text-muted-foreground">
                    You start by typing what is on your mind—whether it is a project roadblock, a decision dilemma, or a reflection on your week.
                  </p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">2. Validation & Reflection</h3>
                  <p className="text-sm text-muted-foreground">
                    The AI coach briefly acknowledges your thoughts, reflecting back key themes to ensure accurate understanding without judgment.
                  </p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">3. Guided Coaching Prompt</h3>
                  <p className="text-sm text-muted-foreground">
                    The AI asks a targeted, open-ended question designed to help you explore alternative solutions, test assumptions, or choose a next step.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Daily Reflection & Bilingual Support */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Daily Reflection & Bilingual Support
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Consistency is key to personal growth. Incorporating a daily coaching question into your morning or evening routine provides structured mental clarity. Browse our list of curated{' '}
                <Link href="/life-coaching-questions" className="text-primary underline font-medium">
                  life coaching questions for goals and reflection
                </Link>{' '}
                to kickstart your sessions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Life-Coaching AI offers full, native support for both English and Ukrainian. You can converse comfortably in either language, and the AI coach will respond with cultural awareness and accurate terminology.
              </p>
            </section>

            {/* Section 4: Honest Limits */}
            <section className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-3">
              <h2 className="text-lg font-semibold text-amber-600 dark:text-amber-400">
                Honest Limits & Safety Guidelines
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                It is essential to understand what the AI life coach is—and what it is not:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-xs text-muted-foreground">
                <li>Life coaching is not psychotherapy, psychiatric treatment, or medical diagnosis.</li>
                <li>The AI coach does not treat mental health conditions, clinical depression, or trauma.</li>
                <li>The AI coach is not a human emergency service or crisis helpline.</li>
                <li>Always consult licensed healthcare professionals for medical or psychological health concerns.</li>
              </ul>
            </section>

            {/* Section 5: FAQs */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                AI Coach FAQs
              </h2>
              <div className="space-y-4">
                {AI_COACH_FAQS.map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-lg border bg-card space-y-1">
                    <h3 className="font-semibold text-base">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA and links */}
            <section className="pt-6 border-t space-y-4">
              <h2 className="text-xl font-bold">Try the AI Coach Now</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/goals">View & Track Goals</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/what-is-life-coaching">Read What Is Life Coaching</Link>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground pt-2">
                Learn about data protection on our{' '}
                <Link href="/privacy" className="text-primary underline">
                  Privacy Policy page
                </Link>.
              </p>
            </section>
          </article>
        </main>

        <Footer lang="en" />
      </div>
    </>
  );
}
