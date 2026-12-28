import { Metadata } from 'next';
import { APP_NAME } from '../../../constants';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Account Deletion Instructions | ${APP_NAME}`,
  description: `Instructions on how to delete your account and all associated personal data from ${APP_NAME}.`,
  path: '/instruction',
  lang: 'en',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
