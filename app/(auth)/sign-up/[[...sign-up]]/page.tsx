import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";

export const instant = false;

export default function SignUpPage() {
  return (
    <Suspense fallback={<div aria-label="Loading sign up" className="min-h-80" />}>
      <SignUp path="/sign-up" routing="path" />
    </Suspense>
  );
}
