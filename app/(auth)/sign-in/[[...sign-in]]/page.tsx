import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";

export const instant = false;

export default function SignInPage() {
  return (
    <Suspense fallback={<div aria-label="Loading sign in" className="min-h-80" />}>
      <SignIn path="/sign-in" routing="path" />
    </Suspense>
  );
}
