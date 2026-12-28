import { SignIn } from "@clerk/nextjs";
import { Metadata } from "next";
import { APP_NAME } from '../../../../constants';
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: `${APP_NAME} - Sign In`,
  description: 'Sign in to access your goals.',
  path: '/sign-in',
  noindex: true,
});

export default function SignInPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <SignIn appearance={{ variables: { colorPrimary: "#0F172A" } }} />
    </div>
  );
}
