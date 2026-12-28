import { SignUp } from "@clerk/nextjs";
import { Metadata } from "next";
import { APP_NAME } from '../../../../constants';
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: `${APP_NAME} - Sign Up`,
  description: 'Create an account to save your goals.',
  path: '/sign-up',
  noindex: true,
});

export default function SignUpPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <SignUp appearance={{ variables: { colorPrimary: "#0F172A" } }} />
    </div>
  );
}
