import { Metadata } from 'next';
import NavBar from './NavBar';
import { APP_NAME } from '../../../constants';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: `Goals | ${APP_NAME}`,
  description: 'Manage your personal goals.',
  path: '/goals',
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="m-auto max-w-7xl p-4">{children}</main>
    </>
  );
}
