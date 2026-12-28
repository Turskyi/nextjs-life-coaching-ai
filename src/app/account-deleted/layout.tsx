import { Metadata } from 'next';
import { APP_NAME } from '../../../constants';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Account Deleted | ${APP_NAME}`,
  description: `Confirmation that your account and personal data have been deleted from ${APP_NAME}.`,
  path: '/account-deleted',
  lang: 'en',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
