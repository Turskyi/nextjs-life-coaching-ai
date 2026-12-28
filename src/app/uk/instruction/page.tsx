'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import Footer from '@/components/Footer';

export default function UkrainianInstructionPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginRedirect = () => {
    // Redirect to the delete account page.
    router.push('/delete-account');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-background">
      <div className="container mx-auto py-10 px-4 text-center max-w-3xl flex-grow">
        <h1 className="text-3xl font-bold mb-6 pt-4 sm:pt-0">
          Інструкції з видалення акаунта
        </h1>

        <p className="mb-4">
          Ця сторінка дозволяє отримати доступ до ваших даних, а також видалити або керувати ними. Для детальнішої інформації просимо ознайомитися з нашою{' '}
          <a
            href="/uk/privacy"
            className="text-primary underline hover:text-primary/80"
          >
            Політикою конфіденційності
          </a>
          .
        </p>

        <p className="mb-4">
          Щоб розпочати процес видалення акаунта, вам потрібно натиснути кнопку &quot;Увійти для доступу до сторінки видалення акаунта&quot; нижче. Це спрямує вас на сторінку входу. Після авторизації ви отримаєте доступ до сторінки остаточного видалення.
        </p>
        <p className="mb-6">
          <strong>Важливо:</strong> Видалення акаунта назавжди вилучить усі ваші дані, включаючи створені цілі. Будь ласка, переконайтеся, що ви зберегли важливу для вас інформацію перед виконанням дії.
        </p>

        <Button
          onClick={handleLoginRedirect}
          disabled={isLoading}
          variant="default"
        >
          Увійти для доступу до сторінки видалення акаунта
        </Button>
      </div>
      <Footer lang="ua" />
    </div>
  );
}
