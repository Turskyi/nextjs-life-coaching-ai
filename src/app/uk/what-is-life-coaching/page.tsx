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
  generateWebPageJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Що таке лайф-коучинг і як він працює | ${APP_NAME}`,
  description:
    'Дізнайтеся, що таке лайф-коучинг, як проходять коучингові сесії, які теми можна вирішувати та чим коучинг відрізняється від психотерапії.',
  path: '/uk/what-is-life-coaching',
  lang: 'ua',
});

export default function UkrainianWhatIsLifeCoachingPage() {
  const pageUrl = `${SITE_URL}/uk/what-is-life-coaching`;
  const webPageJsonLd = generateWebPageJsonLd({
    title: `Що таке лайф-коучинг і як він працює | ${APP_NAME}`,
    description:
      'Дізнайтеся, що таке лайф-коучинг, як проходять коучингові сесії, які теми можна вирішувати та чим коучинг відрізняється від психотерапії.',
    url: pageUrl,
    lang: 'ua',
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Головна', url: `${SITE_URL}/uk` },
    { name: 'Що таке лайф-коучинг?', url: pageUrl },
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
          {/* Breadcrumb Navigation */}
          <nav aria-label="Хлібні крихти" className="text-sm text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/uk" className="hover:underline">Головна</Link>
              </li>
              <li>/</li>
              <li className="text-foreground font-medium" aria-current="page">
                Що таке лайф-коучинг?
              </li>
            </ol>
          </nav>

          <article className="space-y-8">
            <header className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Що таке лайф-коучинг і як він працює
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Лайф-коучинг — це партнерський, недирективний процес, що допомагає формулювати цілі, проходити життєві зміни та розкривати власні відповіді за допомогою влучних запитань і структурованих дій.
              </p>
            </header>

            {/* Section 1: Definition */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Суть та принципи лайф-коучингу
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                В основі лайф-коучингу лежить переконання, що людина має внутрішній потенціал і ресурси для вирішення власних життєвих завдань. Коуч не дає готових порад чи консультаційних інструкцій, а виступає фасилітатором мислення.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Завдяки безоціночному слуханню та глибоким запитанням створиться простір, де людина може проаналізувати свої пріоритети, помітити обмежуючі переконання та побудувати дієвий план досягнення бажаного.
              </p>
            </section>

            {/* Section 2: How a Coaching Conversation Works */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Як проходить коучингова сесія
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Коучинговий діалог будується за певною структурою для переходу від ідеї до конкретних дій:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>
                  <strong className="text-foreground">Визначення теми:</strong> Ви обираєте конкретний фокус (ціль, кар&apos;єрний вибір, створення звички чи подолання сумнівів).
                </li>
                <li>
                  <strong className="text-foreground">Дослідження через запитання:</strong> Коуч ставить відкриті запитання, які спонукають подивитися на ситуацію під новим кутом.
                </li>
                <li>
                  <strong className="text-foreground">Пошук варіантів:</strong> Ви генеруєте альтернативні шляхи вирішення без передчасної самокритики.
                </li>
                <li>
                  <strong className="text-foreground">План дій:</strong> Сесія завершується формулюванням конкретних кроків, які ви берете в роботу.
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                Ознайомтеся з нашими зразками у статті{' '}
                <Link href="/uk/life-coaching-questions" className="text-primary underline font-medium">
                  запитання для лайф-коучингу: цілі та рефлексія
                </Link>.
              </p>
            </section>

            {/* Section 3: Topics Fitting Life Coaching */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                З якими темами працює лайф-коучинг?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Коучинговий підхід застосовується у багатьох сферах особистого й професійного життя:
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">Ясність цілей</h3>
                  <p className="text-xs text-muted-foreground">Перетворення розмитих бажань у SMART-цілі з конкретними кроками.</p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">Формування звичок</h3>
                  <p className="text-xs text-muted-foreground">Побудова стабільних ранкових та вечірніх рутин без вигорання.</p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">Кар&apos;єрний розвиток</h3>
                  <p className="text-xs text-muted-foreground">Оцінка перспектив змінити сферу, підготовка до зростання чи ведення проектів.</p>
                </div>
                <div className="p-4 rounded-lg border bg-card space-y-1">
                  <h3 className="font-semibold text-base">Баланс та межі</h3>
                  <p className="text-xs text-muted-foreground">Встановлення здорових меж між роботою та особистим життям.</p>
                </div>
              </div>
            </section>

            {/* Section 4: Life Coaching vs Therapy */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Лайф-коучинг та психотерапія: ключові відмінності
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Розуміння різниці між коучингом і терапією допомагає обрати правильний інструмент:
              </p>
              <div className="border rounded-xl overflow-hidden text-sm">
                <div className="grid grid-cols-2 bg-muted p-3 font-semibold border-b">
                  <div>Лайф-коучинг</div>
                  <div>Психотерапія</div>
                </div>
                <div className="grid grid-cols-2 p-3 border-b text-muted-foreground">
                  <div>Орієнтований на теперішнє та майбутнє</div>
                  <div>Орієнтована на минуле та зцілення травм</div>
                </div>
                <div className="grid grid-cols-2 p-3 border-b text-muted-foreground">
                  <div>Фокус на діях та цілях</div>
                  <div>Фокус на глибоких почуттях і симптомах</div>
                </div>
                <div className="grid grid-cols-2 p-3 text-muted-foreground">
                  <div>Немедична практика без діагнозів</div>
                  <div>Клінічна практика з медичною діагностикою</div>
                </div>
              </div>
            </section>

            {/* Section 5: How an AI Coach Fits In */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Роль AI лайф-коуча
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Штучний інтелект відкриває цілодобовий доступ до принципів коучингу. AI лайф-коуч створює безпечний простір для рефлексії, допомогає впорядковувати думки та ставити коучингові запитання без часових обмежень.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Дізнайтеся більше про особливості інструменту у посібнику про{' '}
                <Link href="/uk/ai-life-coach" className="text-primary underline font-medium">
                  AI лайф-коуч: запитання, цілі та рефлексія
                </Link>.
              </p>
            </section>

            {/* Honest Limits Notice */}
            <section className="p-5 rounded-lg border border-amber-500/30 bg-amber-500/5 space-y-2">
              <h2 className="text-base font-semibold text-amber-600 dark:text-amber-400">
                Застереження про межі компетенції
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Лайф-коучинг не є медичною чи психотерапевтичною допомогою. AI-коуч не проводить діагностику й не ставить медичних чи психологічних діагнозів. У разі потреби звертайтеся до фахівців у галузі охорони здоров&apos;я.
              </p>
            </section>

            {/* Related pages and CTA */}
            <section className="pt-6 border-t space-y-4">
              <h2 className="text-xl font-bold">Наступні кроки</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/goals">Створити свої цілі</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/uk/life-coaching-questions">Переглянути запитання</Link>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground pt-2">
                Для ознайомлення з юридичною інформацією відвідайте сторінку{' '}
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
