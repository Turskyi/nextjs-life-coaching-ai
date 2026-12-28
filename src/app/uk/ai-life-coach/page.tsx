import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo-no-bg.png';
import { APP_NAME, SITE_URL } from '../../../../constants';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import {
  constructMetadata,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
  generateWebPageJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `AI лайф-коуч - запитання, цілі та рефлексія | ${APP_NAME}`,
  description:
    'Як штучний інтелект допомагає структурувати цілі, ставити щоденні запитання для рефлексії та досягати ясності в особистому житті та кар’єрі.',
  path: '/uk/ai-life-coach',
  lang: 'ua',
});

const AI_COACH_FAQS_UA = [
  {
    question: 'Чим AI лайф-коуч відрізняється від звичайного чат-бота?',
    answer:
      'На відміну від стандартних чат-ботів, які дають шаблонні поради чи лекції, Life-Coaching AI налаштований за принципами коучингу. Він слухає, підтверджує розуміння та ставить відкриті запитання для виявлення власних рішень.',
  },
  {
    question: 'Чи є діалог з AI-коучем конфіденційним?',
    answer:
      'Так. Ви можете спілкуватися анонімно без реєстрації. Якщо ви створюєте акаунт, ваші цілі та історія залишаються приватними і можуть бути видалені в один клік.',
  },
  {
    question: 'Чи підтримує AI-коуч українську мову?',
    answer:
      'Так. Life-Coaching AI має повноцінну підтримку української та англійської мов для рефлексії та постановки цілей.',
  },
  {
    question: 'Які межі компетенції AI лайф-коуча?',
    answer:
      'AI-коуч призначений виключно для цілей, рефлексії та розвитку звичок. Він не є психотерапевтом, лікарем чи службою екстреної допомоги.',
  },
];

export default function UkrainianAiLifeCoachPage() {
  const pageUrl = `${SITE_URL}/uk/ai-life-coach`;
  const webPageJsonLd = generateWebPageJsonLd({
    title: `AI лайф-коуч - запитання, цілі та рефлексія | ${APP_NAME}`,
    description:
      'Як штучний інтелект допомагає структурувати цілі, ставити щоденні запитання для рефлексії та досягати ясності в особистому житті та кар’єрі.',
    url: pageUrl,
    lang: 'ua',
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Головна', url: `${SITE_URL}/uk` },
    { name: 'AI лайф-коуч', url: pageUrl },
  ]);

  const faqJsonLd = generateFaqJsonLd(AI_COACH_FAQS_UA);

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
            <Link href="/uk" className="flex items-center gap-3 group">
              <Image
                src={logo}
                alt={`${APP_NAME} логотип`}
                width={40}
                height={40}
                className="transition group-hover:scale-105"
              />
              <span className="font-bold text-lg tracking-tight">{APP_NAME}</span>
            </Link>
            <Button size="sm" asChild>
              <Link href="/goals">Переглянути цілі</Link>
            </Button>
          </div>
        </header>

        <main className="container mx-auto max-w-3xl px-4 py-10 flex-grow space-y-8">
          <nav aria-label="Хлібні крихти" className="text-sm text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/uk" className="hover:underline">Головна</Link>
              </li>
              <li>/</li>
              <li className="text-foreground font-medium" aria-current="page">
                AI лайф-коуч
              </li>
            </ol>
          </nav>

          <article className="space-y-8">
            <header className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                AI лайф-коуч - запитання, цілі та рефлексія
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Інтелектуальний 24/7 коучинговий асистент для структурування цілей, щоденної рефлексії та підтримки фокусу на головному.
              </p>
            </header>

            {/* Section 1: What the AI Coach Does */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Як працює AI лайф-коуч
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                AI лайф-коуч у Life-Coaching AI створений спеціально на основі професійних методик. На відміну від стандартних чат-ботів, які дають непотрібні поради, наш асистент слухає, пропонує коротку рефлексію та ставить одне відкрите коучингове запитання.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Інтегруючись із вашим списком цілей, AI-коуч може посилатися на ваші пріоритети під час розмови. Дізнайтеся більше про підхід у посібнику{' '}
                <Link href="/uk/what-is-life-coaching" className="text-primary underline font-medium">
                  що таке лайф-коучинг і як він працює
                </Link>.
              </p>
            </section>

            {/* Section 2: What a Session Looks Like */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Як виглядає сесія з AI-коучем
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Процес коучингової взаємодії розроблений для зручного щоденного використання:
              </p>
              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">1. Опис вашої ситуації</h3>
                  <p className="text-sm text-muted-foreground">
                    Ви описуєте те, що вас турбує — поточну задачу, сумнів у рішенні чи підсумки тижня.
                  </p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">2. Валідація та дзеркало</h3>
                  <p className="text-sm text-muted-foreground">
                    AI-коуч підтверджує розуміння, повертаючи ключові тези без суджень чи нав’язування думки.
                  </p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">3. Влучне запитання</h3>
                  <p className="text-sm text-muted-foreground">
                    Асистент ставить коучингове запитання, яке спонукає сформулювати власні висновки та наступний крок.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Daily Reflection & Bilingual Support */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Щоденна рефлексія та двомовність
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Регулярність — запорука особистого зростання. Використання щоденного коучингового запитання допомагає тримати фокус. Перегляньте нашу добірку{' '}
                <Link href="/uk/life-coaching-questions" className="text-primary underline font-medium">
                  коучингових запитань для цілей та рефлексії
                </Link>.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Life-Coaching AI має повноцінну підтримку української та англійської мов, забезпечуючи природне спілкування та коучингову терминологію.
              </p>
            </section>

            {/* Section 4: Honest Limits */}
            <section className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-3">
              <h2 className="text-lg font-semibold text-amber-600 dark:text-amber-400">
                Чесні обмеження та безпека
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Важливо розуміти межі застосування AI-коуча:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-xs text-muted-foreground">
                <li>Лайф-коучинг не є психотерапією чи медичним лікуванням.</li>
                <li>AI-коуч не ставить медичних чи психологічних діагнозів.</li>
                <li>AI-коуч не є службою екстреної допомоги у кризових ситуаціях.</li>
                <li>При медичних чи психологічних розладах звертайтеся до фахівців.</li>
              </ul>
            </section>

            {/* Section 5: FAQs */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Поширені запитання про AI-коуча
              </h2>
              <div className="space-y-4">
                {AI_COACH_FAQS_UA.map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-lg border bg-card space-y-1">
                    <h3 className="font-semibold text-base">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA and links */}
            <section className="pt-6 border-t space-y-4">
              <h2 className="text-xl font-bold">Спробуйте AI-коуча вже зараз</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/goals">Переглянути та вести цілі</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/uk/what-is-life-coaching">Читати про лайф-коучинг</Link>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground pt-2">
                Детальніше про захист даних дивіться у нашому розділі{' '}
                <Link href="/privacy" className="text-primary underline">
                  Політика конфіденційності
                </Link>.
              </p>
            </section>
          </article>
        </main>

        <Footer lang="ua" />
      </div>
    </>
  );
}
