import { H1 } from '@/components/ui/H1';
import { H2 } from '@/components/ui/H2';
import { Metadata } from 'next';
import { APP_NAME, DEVELOPER_DOMAIN } from '../../../../constants';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Підтримка | ${APP_NAME}`,
  description: `Отримайте допомогу та підтримку для застосунку ${APP_NAME}. Контактні дані, поширені запитання та інструкції.`,
  path: '/uk/support',
  lang: 'ua',
});

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background">
      <section className="space-y-6">
        <div className="container mx-auto p-4 mt-6 space-y-6 max-w-4xl">
          <div className="space-y-3 mt-8">
            <H1>Підтримка застосунку &quot;{APP_NAME}&quot;</H1>
            <p className="text-muted-foreground">
              Ми тут, щоб допомогти. Якщо у вас виникли запитання щодо роботи застосунку, вашої конфіденційності чи ви бажаєте поділитися відгуком — ми на зв’язку.
            </p>
          </div>

          <div className="space-y-3">
            <H2>Наші контакти</H2>
            <p className="text-muted-foreground">Якщо вам потрібна допомога, звертайтеся:</p>
            <p>
              <a href={`mailto:support@${DEVELOPER_DOMAIN}`} className="text-primary underline font-medium">
                support@{DEVELOPER_DOMAIN}
              </a>
            </p>
            <p>
              Приєднуйтесь до нашої групи підтримки в Telegram:{' '}
              <a
                href="https://t.me/+ooDZkd_gKbFmOGM6"
                className="text-primary underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Група підтримки Life-Coaching AI у Telegram
              </a>
            </p>
            <p>
              Або скористайтеся формою зворотного зв’язку на сторінці розробника:{' '}
              <a
                href={`https://${DEVELOPER_DOMAIN}/#/support`}
                className="text-primary underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {DEVELOPER_DOMAIN}/support
              </a>
            </p>
          </div>

          <div className="space-y-3">
            <H2>Управління акаунтом та даними</H2>
            <p className="text-muted-foreground">
              Щоб видалити свій акаунт та всі пов’язані дані, відвідайте сторінку{' '}
              <Link href="/instruction" className="text-primary underline font-medium">
                Інструкції з видалення акаунта
              </Link>.
            </p>
          </div>

          <div className="space-y-3">
            <H2>Політика конфіденційності</H2>
            <p className="text-muted-foreground">
              Ознайомитися з повною політикою конфіденційності можна тут:{' '}
              <Link href="/privacy" className="text-primary underline font-medium">
                Політика конфіденційності
              </Link>
            </p>
          </div>

          <div className="space-y-3">
            <H2>Поширені запитання</H2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                Чи дійсно застосунок безкоштовний? — Так, у ньому немає жодних платих функцій чи покупок.
              </li>
              <li>
                Чи потрібно створювати акаунт для використання чату? — Ні, анонімний чат доступний без реєстрації.
              </li>
              <li>
                Чи можу я керувати своїми цілями? — Так, авторизовані користувачі можуть вільно додавати, редагувати та видаляти цілі.
              </li>
              <li>
                Як видалити свої дані? — Скористайтеся посиланням вище для остаточного видалення акаунта та всіх даних.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <Footer lang="ua" />
    </div>
  );
}
