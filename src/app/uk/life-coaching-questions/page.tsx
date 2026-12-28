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
  title: `Запитання для лайф-коучингу: цілі та рефлексія | ${APP_NAME}`,
  description:
    'Добірка ефективних коучингових запитань для постановки цілей, щотижневого аналізу, прийняття рішень, формування звичок і кар’єрного зростання.',
  path: '/uk/life-coaching-questions',
  lang: 'ua',
});

const QUESTION_CATEGORIES_UA = [
  {
    title: '1. Постановка цілей та візія',
    usageNote: 'Використовуйте ці запитання при старті нового етапу, плануванні проектів чи уточненні довгострокових прагнень.',
    questions: [
      'Як виглядає ваш ідеальний результат у цій сфері через 12 місяців?',
      'Якби ви були впевнені у 100% успіху, який перший крок ви б зробили вже сьогодні?',
      'Чому досягнення цієї цілі має для вас глибоке значення саме зараз?',
      'Які три головні перешкоди можуть виникнути і як ви можете підготуватися до них заздалегідь?',
      'За якими критеріями ви вимірюватимете свій щотижневий прогрес?',
    ],
  },
  {
    title: '2. Щотижнева рефлексія та підсумки',
    usageNote: 'Ставте собі ці запитання щонеділі або щопонеділка для оцінки динаміки та корекції пріоритетів.',
    questions: [
      'Що стало вашою найбільшою перемогою чи приводом для гордості за останні 7 днів?',
      'Де ви відчули найбільший опір, втому чи відволікання?',
      'Який головний урок цього тижня ви застосуєте на наступному?',
      'Яка одна головна задача має бути виконана наступного тижня першочергово?',
      'Яку рутинну або виснажливу справу ви можете делегувати або відкинути?',
    ],
  },
  {
    title: '3. Прийняття рішень та вибір',
    usageNote: 'Застосовуйте ці запитання, коли вагаєтеся між альтернативами чи шукаєте ясність у невизначеності.',
    questions: [
      'Що порадила б вам зробити ваша майбутня версія через п’ять років?',
      'Якби фінансовий та соціальний результат був однаковим, який вибір найкраще відповідає вашим цінностям?',
      'Чого саме ви побоюєтеся у разі прийняття сміливого рішення?',
      'Який вибір принесе вам найбільший внутрішній спокій у довгостроковій перспективі?',
      'Якої інформації вам бракує і як її швидко отримати?',
    ],
  },
  {
    title: '4. Формування звичок та рутин',
    usageNote: 'Використовуйте для створення стабільних щоденних ритуалів та подолання прокрастинації.',
    questions: [
      'Яку малу 2-хвилинну звичку ви можете впровадити вже сьогодні?',
      'Який зовнішній тригер чи нагадування допоможе діяти регулярно?',
      'Як зробити нову звичку максимально простою та приємною для виконання?',
      'Який бар’єр можна прибрати просто зараз, щоб полегшити старт?',
      'Як ви м’яко повернетеся до ритму, якщо пропустите один день?',
    ],
  },
  {
    title: "5. Кар'єрний розвиток та лідерство",
    usageNote: 'Ставте ці запитання під час оцінки професійного задоволення чи підготовки до змін у роботі.',
    questions: [
      'Які конкретні навички зроблять вас найбільш цінним фахівцем у вашій галузі через два роки?',
      'Наскільки ваша поточна роль відповідає вашим сильним сторонам та інтересам?',
      'Який новий проект чи відповідальність викличе у вас професійне зростання?',
      'Хто у вашому оточенні може стати ментором або партнером для наступного кроку?',
      'Яку особисту межу на роботі вам варто встановити для збереження ресурсу?',
    ],
  },
  {
    title: '6. Стосунки та комунікація',
    usageNote: 'Застосовуйте для покращення взаєморозуміння, вирішення непорозумінь та зміцнення контактів.',
    questions: [
      'Які припущення про іншу сторону можуть викривляти ваше сприйняття ситуації?',
      'Як ви можете висловити свої потреби та межі чітко й доброзичливо?',
      'Як ви можете проявити щиру вдячність людям, які вас підтримують?',
      'Якої розмови ви уникаєте і яку користь принесе її проведення?',
      'Як ви можете принести більше уважності та слухання у ваші щоденні контакти?',
    ],
  },
];

export default function UkrainianLifeCoachingQuestionsPage() {
  const pageUrl = `${SITE_URL}/uk/life-coaching-questions`;
  const webPageJsonLd = generateWebPageJsonLd({
    title: `Запитання для лайф-коучингу: цілі та рефлексія | ${APP_NAME}`,
    description:
      'Добірка ефективних коучингових запитань для постановки цілей, щотижневого аналізу, прийняття рішень, формування звичок і кар’єрного зростання.',
    url: pageUrl,
    lang: 'ua',
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Головна', url: `${SITE_URL}/uk` },
    { name: 'Запитання для коучингу', url: pageUrl },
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
          <nav aria-label="Хлібні крихти" className="text-sm text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/uk" className="hover:underline">Головна</Link>
              </li>
              <li>/</li>
              <li className="text-foreground font-medium" aria-current="page">
                Запитання для коучингу
              </li>
            </ol>
          </nav>

          <article className="space-y-8">
            <header className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Запитання для лайф-коучингу: цілі та рефлексія
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                У професійному лайф-коучингу влучно поставлене відкрите запитання відкриває ясність, яку не дасть жодна порада. Використовуйте цю структуровану добірку для ведення щоденника, підбиття підсумків тижня та самокоучингу.
              </p>
            </header>

            {/* Introductory context */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Сила сильних запитань
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Поради чи інструкції часто викликають пасивність або сумніви. Відкриті коучингові запитання, навпаки, вмикають пошук рішень, аналіз власних цінностей та особисту відповідальність.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Під час діалогу з AI-коучем або самостійної рефлексії ці запитання допомагають вийти з автоматичного мислення. Читайте детальніше про методи у статті{' '}
                <Link href="/uk/what-is-life-coaching" className="text-primary underline font-medium">
                  що таке лайф-коучинг і як він працює
                </Link>.
              </p>
            </section>

            {/* Question Categories */}
            <section className="space-y-10">
              <h2 className="text-2xl font-bold tracking-tight">
                Категорії запитань за сферами
              </h2>

              {QUESTION_CATEGORIES_UA.map((cat, idx) => (
                <div key={idx} className="p-6 rounded-xl border bg-card space-y-4 shadow-sm">
                  <h3 className="text-xl font-bold text-foreground">{cat.title}</h3>
                  <p className="text-sm font-medium text-primary/90 bg-primary/10 p-3 rounded-lg border border-primary/20">
                    💡 <strong>Коли використовувати:</strong> {cat.usageNote}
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
                Як застосовувати ці запитання в Life-Coaching AI
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Ви можете скопіювати будь-яке із цих запитань у чат із нашим AI-коучем. Він вислухає ваші міркування та ставить уточнююче коучингове запитання для виявлення глибших деталей.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Дізнайтеся більше у нашому посібнику про{' '}
                <Link href="/uk/ai-life-coach" className="text-primary underline font-medium">
                  AI лайф-коуч: запитання, цілі та рефлексія
                </Link>.
              </p>
            </section>

            {/* CTA and links */}
            <section className="pt-6 border-t space-y-4">
              <h2 className="text-xl font-bold">Розпочніть рефлексію вже зараз</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/goals">Відстежувати свої цілі</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/uk/ai-life-coach">Про AI-коуча</Link>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground pt-2">
                З деталями захисту даних ознайомтеся на сторінці{' '}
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
