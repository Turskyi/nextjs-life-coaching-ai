import { H1 } from '@/components/ui/H1';
import { H2 } from '@/components/ui/H2';
import { Metadata } from 'next';
import { APP_NAME, DEVELOPER_DOMAIN } from '../../../../constants';
import Link from 'next/link';
import Image from 'next/image';
import logo from '../../../assets/logo.png';
import screenshot1 from '../../../../screenshots/screen1.png';
import screenshot2 from '../../../../screenshots/screen2.png';
import screenshot3 from '../../../../screenshots/screen3.png';
import screenshot4 from '../../../../screenshots/screen4.png';
import screenshot5 from '../../../../screenshots/screen5.png';
import Footer from '@/components/Footer';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Про сервіс | ${APP_NAME}`,
  description: `Дізнайтеся про ${APP_NAME} — безкоштовний AI-застосунок, який допомагає формулювати цілі, знаходити напрям та досягати ясності.`,
  path: '/uk/about',
  lang: 'ua',
});

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background">
      <section className="space-y-6">
        <div className="container mx-auto p-4 mt-6 space-y-6 max-w-4xl">
          <div className="space-y-3 mt-8">
            <H1>Ласкаво просимо до {APP_NAME}</H1>
            <p className="text-lg text-muted-foreground">
              Life-Coaching AI — це безкоштовний, приватний та інноваційний застосунок на основі штучного інтелекту, який допомагає визначати цілі, шукати напрям та досягати ясності в особистому й професійному житті.
            </p>
          </div>

          <div className="space-y-4">
            <H2>Чому варто обрати Life-Coaching AI?</H2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>🧠 Спілкування з AI лайф-коучем за професійними методами</li>
              <li>📝 Приватна постановка та відстеження особистих цілей</li>
              <li>🔒 Анонімний чат без обов&apos;язкової реєстрації</li>
              <li>📌 AI пам&apos;ятає ваші цілі після авторизації</li>
              <li>🧹 Видалення акаунта та всіх даних в один клік</li>
              <li>🌑 Лаконічний та зручний темний інтерфейс</li>
              <li>🌍 Повноцінна підтримка української та англійської мов</li>
            </ul>
          </div>

          <div className="space-y-4">
            <H2>Скріншоти застосунку</H2>
            <p className="text-muted-foreground">
              Ось що чекає на вас усередині застосунку:
            </p>
            <div className="flex justify-center overflow-x-auto py-2">
              <div className="flex w-max gap-2">
                <Image
                  src={screenshot1}
                  alt="Скріншот застосунку з AI-чатом"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
                <Image
                  src={screenshot2}
                  alt="Скріншот створення цілей"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
                <Image
                  src={screenshot3}
                  alt="Скріншот списку цілей"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
                <Image
                  src={screenshot4}
                  alt="Скріншот анонімного чату"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
                <Image
                  src={screenshot5}
                  alt="Скріншот налаштувань та конфіденційності"
                  width={250}
                  height={500}
                  className="rounded-lg shadow border"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <H2>Корисні матеріали та посібники</H2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <Link href="/uk/what-is-life-coaching" className="text-primary underline font-medium">
                  Що таке лайф-коучинг і як він працює
                </Link>
              </li>
              <li>
                <Link href="/uk/life-coaching-questions" className="text-primary underline font-medium">
                  Запитання для лайф-коучингу: цілі та рефлексія
                </Link>
              </li>
              <li>
                <Link href="/uk/ai-life-coach" className="text-primary underline font-medium">
                  AI лайф-коуч: можливості та посібник
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-primary underline">
                  Політика конфіденційності
                </Link>
              </li>
              <li>
                <Link href="/uk/support" className="text-primary underline">
                  Сторінка підтримки
                </Link>
              </li>
              <li>
                <a
                  href={`https://${DEVELOPER_DOMAIN}/#/support`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline"
                >
                  Підтримка розробника
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4 pt-2">
            <H2>Готові розпочати?</H2>
            <p className="text-md text-muted-foreground">
              Відкрийте Life-Coaching AI вже сьогодні та зробіть крок до впевненості та впорядкованості власних цілей.
            </p>
          </div>
        </div>
      </section>
      <Footer lang="ua" />
    </div>
  );
}
