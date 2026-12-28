import { Metadata } from 'next';
import { APP_NAME } from '../../../constants';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Delete Account | ${APP_NAME}`,
  description: 'Delete your account and associated data.',
  path: '/delete-account',
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
