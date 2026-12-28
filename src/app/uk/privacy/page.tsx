import { H1 } from '@/components/ui/H1';
import { H2 } from '@/components/ui/H2';
import { Metadata } from 'next';
import { APP_NAME, DEVELOPER_DOMAIN } from '../../../../constants';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Політика конфіденційності | ${APP_NAME}`,
  description: `Політика конфіденційності для веб-сайту та мобільного застосунку ${APP_NAME}. Дізнайтеся, як ми захищаємо ваші дані.`,
  path: '/uk/privacy',
  lang: 'ua',
});

const updateDate = 'Лютий 2026';

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background">
      <section className="space-y-6">
        <div className="container mx-auto p-4 mt-6 space-y-6 max-w-4xl">
          <div className="space-y-3 mt-8">
            <H1>
              Політика конфіденційності веб-сайту та мобільного застосунку &quot;{APP_NAME}&quot;
            </H1>
            <p className="text-sm text-muted-foreground">Останнє оновлення: {updateDate}</p>
          </div>
          <div className="space-y-4">
            <H2>Вступ</H2>
            <p>
              Ласкаво просимо до веб-сайту та мобільного застосунку {APP_NAME}. Ця Політика конфіденційності описує наші правила щодо збору, використання та розкриття інформації, яку ми отримуємо через наш веб-сайт та мобільний застосунок.
            </p>
            <H2>Які дані ми збираємо</H2>
            <p>
              Ми збираємо наступні персональні дані під час використання вами {APP_NAME}:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Електронна пошта (Email)</strong>: Збирається через сервіс Clerk для автентифікації користувачів.
              </li>
              <li>
                <strong>User ID</strong>: Унікальний ідентифікатор, згенерований Clerk для зв’язку вашого акаунта з вашими даними.
              </li>
              <li>
                <strong>Цілі</strong>: Заголовки та зміст ваших особистих цілей зберігаються у нашій базі даних.
              </li>
            </ul>

            <H2>Використання AI-сервісів</H2>
            <p>
              {APP_NAME} використовує сторонні сервіси штучного інтелекту (Groq, Mistral AI, Google Gemini) для формування відповідних коучингових відповідей у чаті.
            </p>
            <p>
              Під час відправлення повідомлення його текст безпечно передається до API цих провайдерів для обробки. Для авторизованих користувачів до запиту можуть додаватися сформульовані цілі для надання релевантного контексту.
            </p>
            <p>
              Ми не передаємо персональні ідентифікаційні дані (такі як ваша електронна пошта чи внутрішній ідентифікатор акаунта) стороннім провайдерам AI.
            </p>

            <H2>Збереження та безпека даних</H2>
            <p>
              Ваші цілі безпечно зберігаються у базі даних MongoDB з дотриманням сучасних стандартів захисту інформації.
            </p>
            <p>
              Ви можете у будь-який момент видалити свої дані через застосунок або скориставшись сторінкою{' '}
              <Link href="/instruction" className="text-primary underline">
                Інструкції з видалення акаунта
              </Link>.
            </p>

            <H2>Передача та розкриття даних</H2>
            <p>
              Ми не продаємо, не обмінюємо та не передаємо ваші особисті дані третім особам.
            </p>

            <H2>Контакти</H2>
            <p>
              Якщо у вас виникли запитання щодо цієї Політики конфіденційності, звертайтеся за адресою{' '}
              <a href={`mailto:support@${DEVELOPER_DOMAIN}`} className="text-primary underline font-medium">
                support@{DEVELOPER_DOMAIN}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
      <Footer lang="ua" />
    </div>
  );
}
