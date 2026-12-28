import logo from '@/assets/logo-no-bg.png';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { APP_NAME } from '../../../constants';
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
  title: `Лайф-коучинг - AI-коуч для ваших цілей | ${APP_NAME}`,
  description:
    'Безкоштовний AI лайф-коуч для постановки цілей, щотижневої рефлексії та подолання викликів за допомогою влучних коучингових запитань.',
  path: '/uk',
  lang: 'ua',
});

const HOME_FAQS_UA = [
  {
    question: 'Що таке Life-Coaching AI?',
    answer:
      'Life-Coaching AI — це безкоштовний застосунок для постановки цілей, щотижневої рефлексії та конфіденційного діалогу з AI-коучем.',
  },
  {
    question: 'Як працює AI лайф-коуч?',
    answer:
      'AI-коуч ставить відкриті коучингові запитання на основі професійних методик, допомагаючи вам сформулювати власні рішення та визначити пріоритети.',
  },
  {
    question: 'Чи безкоштовний застосунок?',
    answer:
      'Так, ви можете користуватися анонімним AI-чатом та коучинговими запитаннями безкоштовно і без обов’язкової реєстрації.',
  },
  {
    question: 'Чи замінює лайф-коучинг психотерапію?',
    answer:
      'Ні. Лайф-коучинг фокусується на майбутніх цілях, розвитку звичок та пошуку рішень. Він не є медичною чи психотерапевтичною допомогою.',
  },
];

export default function UkrainianHome() {
  const { userId } = auth();

  if (userId) redirect(GOALS_PATH);

  const webSiteJsonLd = generateWebSiteJsonLd('ua');
  const webAppJsonLd = generateWebApplicationJsonLd('ua');
  const faqJsonLd = generateFaqJsonLd(HOME_FAQS_UA);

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
        <Header lang="ua" currentPath="/uk" />

        {/* Hero Section */}
        <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-4 text-center py-12">
          <div className="flex items-center gap-4">
            <Image src={logo} alt={`${APP_NAME} логотип`} width={200} height={200} priority />
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
              {APP_NAME}
            </h1>
          </div>
          <p className="max-w-prose text-center text-lg text-muted-foreground">
            Відкрийте свій потенціал із застосунком для лайф-коучингу на основі штучного інтелекту. Ставте та досягайте цілей за допомогою персоналiзованих запитань, створених допомагати вам знаходити власні відповіді.
          </p>
          <Button size="lg" className="w-80 h-12 text-base font-semibold" asChild>
            <Link href={GOALS_PATH}>Переглянути цілі</Link>
          </Button>
          <p className="text-muted-foreground">або</p>
          <AnonymousAIChatButton />
        </div>

        {/* Crawlable SEO Sections */}
        <div className="container mx-auto max-w-4xl px-4 space-y-16">
          {/* Section 1: What Life Coaching Is */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Що таке лайф-коучинг?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Лайф-коучинг — це партнерський процес, спрямований на подолання відстані між тим, де ви перебуваєте сьогодні, і тим, де бажаєте бути. На відміну від консалтингу чи порад, коучинг виходить із принципу, що саме ви володієте необхідними відповідями для власного життя.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Завдяки рефлексії та влучним запитанням коуч допомагає сформулювати бачення, виявити перешкоди, сформувати корисні звички та побудувати чіткі кроки до досягнення цілей. Читайте наш детальний посібник про те,{' '}
              <Link href="/uk/what-is-life-coaching" className="text-primary underline font-medium">
                що таке лайф-коучинг і як він працює
              </Link>.
            </p>
          </section>

          {/* Section 2: How This App Works */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Як працює Life-Coaching AI
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm space-y-2">
                <h3 className="text-lg font-semibold">1. Сильні запитання</h3>
                <p className="text-sm text-muted-foreground">
                  Доступ до структурованих коучингових запитань для глибокого аналізу цінностей та пошуку пріоритетів.
                </p>
              </div>
              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm space-y-2">
                <h3 className="text-lg font-semibold">2. Постановка цілей</h3>
                <p className="text-sm text-muted-foreground">
                  Формулювання SMART-цілей та їх розбивка на реалістичні щотижневі й щоденні кроки.
                </p>
              </div>
              <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm space-y-2">
                <h3 className="text-lg font-semibold">3. Інтерактивний AI-чат</h3>
                <p className="text-sm text-muted-foreground">
                  Діалог з емпатичним AI-коучем, який слухає, ставить рефлексивні запитання та підтримує фокус.
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Дізнайтеся більше у нашому посібнику про{' '}
              <Link href="/uk/ai-life-coach" className="text-primary underline font-medium">
                AI лайф-коуча
              </Link>.
            </p>
          </section>

          {/* Section 3: Topics It Helps With */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Основні напрями коучингу
            </h2>
            <p className="text-muted-foreground">
              Застосунок Life-Coaching AI допомагає опрацьовувати важливі сфери особистісного та професійного зростання:
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 pt-2">
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <span className="font-semibold text-primary">🎯 Уточнення цілей:</span>
                <span className="text-sm text-muted-foreground">Визначення конкретних життєвих цілей та їх розбивка на зрозумілі етапи.</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <span className="font-semibold text-primary">⚡ Формування звичок:</span>
                <span className="text-sm text-muted-foreground">Створення стійких щоденних рутин та подолання прокрастинації.</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <span className="font-semibold text-primary">💼 Кар&apos;єрне зростання:</span>
                <span className="text-sm text-muted-foreground">Аналіз професійних перспектив, рішень та підтримка у кар&apos;єрних змінах.</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <span className="font-semibold text-primary">🧭 Прийняття рішень:</span>
                <span className="text-sm text-muted-foreground">Зважування альтернатив у складних виборах та знаходження ясності.</span>
              </li>
              <li className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30 col-span-full">
                <span className="font-semibold text-primary">🔄 Щотижнева рефлексія:</span>
                <span className="text-sm text-muted-foreground">Підбиття підсумків тижня, підкреслення здобутків та висновків для руху вперед.</span>
              </li>
            </ul>
            <p className="text-muted-foreground text-sm pt-2">
              Перегляньте нашу добірку{' '}
              <Link href="/uk/life-coaching-questions" className="text-primary underline font-medium">
                коучингових запитань для цілей та рефлексії
              </Link>.
            </p>
          </section>

          {/* Section 4: Life Coaching vs Therapy */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Лайф-коучинг та психотерапія
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Хоча коучинг і психотерапія сприяють особистісному розвитку, вони мають різну направленість:
            </p>
            <div className="grid md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-xl border bg-card">
                <h3 className="font-semibold text-lg mb-2">Лайф-коучинг</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Орієнтований на теперішнє та майбутнє. Допомагає сформулювати цілі, розробити план дій, створити систему підзвітності та підвищити ефективність.
                </p>
              </div>
              <div className="p-5 rounded-xl border bg-card">
                <h3 className="font-semibold text-lg mb-2">Психотерапія</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Орієнтована на зцілення психологічних травм, діагностику та лікування клінічних розладів з ліцензованими фахівцями.
                </p>
              </div>
            </div>
          </section>

          {/* Honest Limits Notice */}
          <section className="p-6 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-2">
            <h2 className="text-lg font-semibold text-amber-600 dark:text-amber-400">
              Важливе застереження про межі компетенції
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Лайф-коучинг не є психотерапією, медичною допомогою або кризисною підтримкою. AI-коуч не ставить діагнозів і не лікує психологічні чи медичні стани. У разі гострого стресу або кризи зверніться до медичних фахівців чи служб екстреної допомоги.
            </p>
          </section>

          {/* Section 5: Short FAQ */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Поширені запитання
            </h2>
            <div className="space-y-4">
              {HOME_FAQS_UA.map((faq, idx) => (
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
              Готові досягати власних цілей?
            </h2>
            <p className="max-w-xl mx-auto text-muted-foreground text-sm sm:text-base">
              Почніть шлях до яскравих результатів вже сьогодні. Скористайтеся анонімним AI-чатом або авторизуйтеся для збереження особистих цілей.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button size="lg" className="w-full sm:w-auto px-8" asChild>
                <Link href={GOALS_PATH}>Розпочати з цілей</Link>
              </Button>
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground underline">
                Політика конфіденційності
              </Link>
            </div>
          </section>
        </div>

        <Footer lang="ua" currentPath="/uk" />
      </main>
    </>
  );
}
