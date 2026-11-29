import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-screen bg-background text-foreground lg:grid-cols-2">
      <section className="hidden flex-col justify-between border-r border-border bg-card px-12 py-10 lg:flex xl:px-16">
        <Link aria-label="Ghost AI home" className="text-lg font-semibold tracking-tight" href="/">
          Ghost AI
        </Link>

        <div className="max-w-md space-y-8">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight">
              A workspace for your ideas.
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              Sign in to continue to your projects and writing workspace.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>Organize your projects.</li>
            <li>Return to your writing workspace.</li>
            <li>Keep your ideas together.</li>
          </ul>
        </div>

        <p className="text-xs text-muted-foreground">Ghost AI</p>
      </section>

      <section className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
        {children}
      </section>
    </main>
  );
}
