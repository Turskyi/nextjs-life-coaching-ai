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
  generateWebPageJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `What Is Life Coaching? How It Works | ${APP_NAME}`,
  description:
    'Discover what life coaching is, how non-directive coaching conversations operate, suitable topics, key differences from therapy, and how AI coaching fits in.',
  path: '/what-is-life-coaching',
  lang: 'en',
});

export default function WhatIsLifeCoachingPage() {
  const pageUrl = `${SITE_URL}/what-is-life-coaching`;
  const webPageJsonLd = generateWebPageJsonLd({
    title: `What Is Life Coaching? How It Works | ${APP_NAME}`,
    description:
      'Discover what life coaching is, how non-directive coaching conversations operate, suitable topics, key differences from therapy, and how AI coaching fits in.',
    url: pageUrl,
    lang: 'en',
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: SITE_URL },
    { name: 'What Is Life Coaching?', url: pageUrl },
  ]);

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
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:underline">Home</Link>
              </li>
              <li>/</li>
              <li className="text-foreground font-medium" aria-current="page">
                What Is Life Coaching?
              </li>
            </ol>
          </nav>

          <article className="space-y-8">
            <header className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                What Is Life Coaching? How It Works
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Life coaching is a collaborative, non-directive process that helps individuals clarify their goals, navigate life transitions, and unlock personal potential through reflective inquiry and structured action.
              </p>
            </header>

            {/* Section 1: Definition */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Understanding Life Coaching
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                At its core, life coaching is rooted in the conviction that individuals possess the inherent creativity and capability to solve their own challenges. Rather than acting as a consultant who hands down pre-packaged solutions or a mentor who shares personal anecdotes, a professional life coach operates as a facilitator of thought.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Through non-judgmental inquiry, active listening, and objective observation, life coaching creates a dedicated space to examine priorities, identify subconscious limiting beliefs, and construct realistic pathways toward fulfillment.
              </p>
            </section>

            {/* Section 2: How a Coaching Conversation Works */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                How a Life Coaching Conversation Works
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                A typical life coaching interaction follows a deliberate structure designed to move from broad ideas to tangible execution:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>
                  <strong className="text-foreground">Goal & Topic Exploration:</strong> You define the specific focus of the session, whether it is clarifying a career pivot, resolving a decision dilemma, or improving daily focus.
                </li>
                <li>
                  <strong className="text-foreground">Reflective Inquiry:</strong> The coach asks targeted, open-ended questions that encourage you to look at the situation from new perspectives and test assumptions.
                </li>
                <li>
                  <strong className="text-foreground">Option Generation:</strong> You brainstorm possible paths forward without immediate self-censorship, weighing pros and cons based on your core values.
                </li>
                <li>
                  <strong className="text-foreground">Action Commitment:</strong> The conversation concludes with concrete, time-bound steps that you choose to take before the next reflection checkpoint.
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                To see examples of effective prompts used in these sessions, explore our curated list of{' '}
                <Link href="/life-coaching-questions" className="text-primary underline font-medium">
                  life coaching questions for goals and reflection
                </Link>.
              </p>
            </section>

            {/* Section 3: Topics Fitting Life Coaching */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                What Topics Fit Life Coaching?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Life coaching can be applied across numerous personal and professional dimensions:
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">Goal Clarity & Execution</h3>
                  <p className="text-xs text-muted-foreground">Transforming vague intentions into SMART goals with structured milestones.</p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">Habits & Daily Routines</h3>
                  <p className="text-xs text-muted-foreground">Designing repeatable morning or evening systems and eliminating friction.</p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">Career Progress & Leadership</h3>
                  <p className="text-xs text-muted-foreground">Evaluating promotions, skill development, or changing career trajectories.</p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">Work-Life Integration</h3>
                  <p className="text-xs text-muted-foreground">Establishing healthy boundaries, preventing burnout, and prioritizing personal time.</p>
                </div>
              </div>
            </section>

            {/* Section 4: Life Coaching vs Therapy */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Life Coaching vs. Therapy: Key Distinctions
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Understanding the boundary between coaching and therapy ensures you seek the appropriate support for your situation:
              </p>
              <div className="border rounded-xl overflow-hidden text-sm">
                <div className="grid grid-cols-2 bg-muted p-3 font-semibold border-b">
                  <div>Life Coaching</div>
                  <div>Psychotherapy & Counseling</div>
                </div>
                <div className="grid grid-cols-2 p-3 border-b text-muted-foreground">
                  <div>Focuses on current state and future goals</div>
                  <div>Focuses on past trauma and emotional healing</div>
                </div>
                <div className="grid grid-cols-2 p-3 border-b text-muted-foreground">
                  <div>Action and strategy oriented</div>
                  <div>Insight and symptom relief oriented</div>
                </div>
                <div className="grid grid-cols-2 p-3 text-muted-foreground">
                  <div>Non-clinical; no medical diagnosis</div>
                  <div>Clinical; diagnoses and treats mental health conditions</div>
                </div>
              </div>
            </section>

            {/* Section 5: How an AI Coach Fits In */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                How an AI Life Coach Fits In
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Modern artificial intelligence introduces unprecedented accessibility to life coaching principles. An AI life coach provides a 24/7, confidential space to talk through thoughts, organize goals, and complete daily reflections without scheduling conflicts or high monetary barriers.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                While an AI assistant does not replace human empathy or human relationships, it acts as an immediate sounding board to help you organize thoughts and maintain momentum. Read our detailed guide on the{' '}
                <Link href="/ai-life-coach" className="text-primary underline font-medium">
                  AI Life Coach feature and session flow
                </Link>{' '}
                to learn more.
              </p>
            </section>

            {/* Honest Limits Notice */}
            <section className="p-5 rounded-lg border border-amber-500/30 bg-amber-500/5 space-y-2">
              <h2 className="text-base font-semibold text-amber-600 dark:text-amber-400">
                Scope & Safety Disclaimer
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Life coaching is strictly non-clinical. It is not psychotherapy, medical treatment, or crisis intervention. The AI life coach cannot diagnose, treat, or advise on psychological or medical conditions. If you need clinical mental health care, please reach out to a licensed professional.
              </p>
            </section>

            {/* Related pages and CTA */}
            <section className="pt-6 border-t space-y-4">
              <h2 className="text-xl font-bold">Next Steps</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/goals">Set Your Goals Now</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/life-coaching-questions">Explore Coaching Questions</Link>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground pt-2">
                For legal and security details, consult our{' '}
                <Link href="/privacy" className="text-primary underline">
                  Privacy Policy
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
