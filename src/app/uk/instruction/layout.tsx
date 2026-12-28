import { Metadata } from 'next';
import { APP_NAME } from '../../../../constants';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Інструкція з видалення акаунта | ${APP_NAME}`,
  description: `Інструкція щодо того, як видалити свій акаунт та всі пов'язані дані із застосунку ${APP_NAME}.`,
  path: '/uk/instruction',
  lang: 'ua',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
