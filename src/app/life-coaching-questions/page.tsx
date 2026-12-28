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
  title: `Life Coaching Questions for Goals and Reflection | ${APP_NAME}`,
  description:
    'Explore powerful life coaching questions grouped by goal setting, weekly review, decision making, habit building, career progress, and personal relationships.',
  path: '/life-coaching-questions',
  lang: 'en',
});

const QUESTION_CATEGORIES = [
  {
    title: '1. Goal Setting & Vision Questions',
    usageNote: 'Use these questions when embarking on a new milestone, starting a project, or refining your long-term life strategy.',
    questions: [
      'What does ideal success look like in this area 12 months from today?',
      'If you knew you could not fail, what specific step would you take first?',
      'Why does achieving this goal matter deeply to you right now?',
      'What top three obstacles could stand in your way, and how can you prepare for them?',
      'How will you measure progress along the way to know you are on track?',
    ],
  },
  {
    title: '2. Weekly Review & Reflection Questions',
    usageNote: 'Use these questions every Sunday evening or Monday morning to evaluate your weekly momentum and adjust priorities.',
    questions: [
      'What was your biggest win or proudest achievement over the past seven days?',
      'Where did you experience friction, distraction, or unexpected resistance?',
      'What is one lesson you learned this week that you will apply next week?',
      'What single priority must get done next week to move the needle?',
      'What energy-draining commitment or task can you eliminate or delegate?',
    ],
  },
  {
    title: '3. Decision Making & Choice Questions',
    usageNote: 'Use these questions when feeling torn between two options, facing uncertainty, or needing perspective at a crossroads.',
    questions: [
      'What would your future self advise you to choose in this situation?',
      'If both choices had equal financial or social outcomes, which path aligns best with your values?',
      'What are you afraid might happen if you make the bold choice?',
      'What choice would give you the greatest peace of mind three years from now?',
      'What information are you missing, and how can you gather it quickly?',
    ],
  },
  {
    title: '4. Habit Building & Routine Questions',
    usageNote: 'Use these questions when designing daily systems, breaking procrastination, or establishing consistent morning and evening routines.',
    questions: [
      'What tiny, 2-minute habit could you start today that would snowball over time?',
      'What environment cue or trigger can remind you to take action consistently?',
      'How can you make the desired habit simpler and more rewarding to complete?',
      'What friction can you remove right now to make starting effortless?',
      'How will you reset gracefully if you miss a single day?',
    ],
  },
  {
    title: '5. Career Progress & Leadership Questions',
    usageNote: 'Use these questions when assessing job satisfaction, preparing for performance reviews, or evaluating a career move.',
    questions: [
      'What specific skills or knowledge will make you most valuable in your field over the next two years?',
      'How well does your current role align with your natural strengths and interests?',
      'What key project or responsibility would challenge you to grow professionally?',
      'Who in your professional network can mentor or collaborate with you on your next step?',
      'What boundary do you need to set at work to protect your focus and well-being?',
    ],
  },
  {
    title: '6. Personal Relationships & Communication Questions',
    usageNote: 'Use these questions when seeking to improve personal connections, resolve misunderstandings, or build supportive networks.',
    questions: [
      'What assumption might you be making about the other person in this dynamic?',
      'How can you express your needs and boundaries clearly and with kindness?',
      'What can you do to show genuine appreciation for the people who support you?',
      'What conversation are you avoiding, and what benefit would resolving it bring?',
      'How can you bring more presence and active listening to your interactions?',
    ],
  },
];

export default function LifeCoachingQuestionsPage() {
  const pageUrl = `${SITE_URL}/life-coaching-questions`;
  const webPageJsonLd = generateWebPageJsonLd({
    title: `Life Coaching Questions for Goals and Reflection | ${APP_NAME}`,
    description:
      'Explore powerful life coaching questions grouped by goal setting, weekly review, decision making, habit building, career progress, and personal relationships.',
    url: pageUrl,
    lang: 'en',
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: SITE_URL },
    { name: 'Life Coaching Questions', url: pageUrl },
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
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:underline">Home</Link>
              </li>
              <li>/</li>
              <li className="text-foreground font-medium" aria-current="page">
                Life Coaching Questions
              </li>
            </ol>
          </nav>

          <article className="space-y-8">
            <header className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Life Coaching Questions for Goals and Reflection
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In professional life coaching, asking the right open-ended question at the right moment unlocks clarity that advice alone cannot provide. Use this categorized list to guide your journaling, weekly reviews, and self-coaching.
              </p>
            </header>

            {/* Introductory context */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Why Powerful Questions Work
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Statements and advice often trigger defensiveness or passive agreement. By contrast, open-ended coaching questions direct brain activity toward problem-solving, values alignment, and personal agency.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When working with an AI coach or journaling independently, these questions help break automatic thinking patterns and expose hidden assumptions. Learn more about the methodology in our article on{' '}
                <Link href="/what-is-life-coaching" className="text-primary underline font-medium">
                  what life coaching is and how it works
                </Link>.
              </p>
            </section>

            {/* Question Categories */}
            <section className="space-y-10">
              <h2 className="text-2xl font-bold tracking-tight">
                Curated Questions by Domain
              </h2>

              {QUESTION_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="p-6 rounded-xl border bg-card space-y-4 shadow-sm">
                  <h3 className="text-xl font-bold text-foreground">{cat.title}</h3>
                  <p className="text-sm font-medium text-primary/90 bg-primary/10 p-3 rounded-lg border border-primary/20">
                    💡 <strong>When to use:</strong> {cat.usageNote}
                  </p>
                  <ul className="space-y-3 pt-2">
                    {cat.questions.map((q, qIdx) => (
                      <li key={qIdx} className="flex items-start gap-3 text-muted-foreground text-sm sm:text-base">
                        <span className="text-primary font-bold">▪</span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* How to use with AI Coach */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Using These Questions in Life-Coaching AI
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                You can copy any of these questions directly into our AI coach chat to begin an interactive session. The AI coach will listen to your answer and offer insightful follow-up questions tailored to your specific response.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                To discover how our interactive assistant guides your reflections daily, read our{' '}
                <Link href="/ai-life-coach" className="text-primary underline font-medium">
                  AI Life Coach guide
                </Link>.
              </p>
            </section>

            {/* CTA and links */}
            <section className="pt-6 border-t space-y-4">
              <h2 className="text-xl font-bold">Start Reflecting Today</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/goals">Track Your Goals</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/ai-life-coach">Learn About AI Coach</Link>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground pt-2">
                Review your privacy protections on our{' '}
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
