import { SparklesIcon, ArrowRightIcon, CodeIcon } from "lucide-react";
import Link from "next/link";

const clerkConfigured = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

async function getAuthState() {
  if (!clerkConfigured) return { userId: null };
  const { auth } = await import("@clerk/nextjs/server");
  return auth();
}

export default async function Home() {
  const { userId } = await getAuthState();

  if (userId) {
    const { redirect } = await import("next/navigation");
    redirect("/chat");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6">
      <div className="flex max-w-lg flex-col items-center gap-8 text-center">
        <SparklesIcon className="h-12 w-12 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">NIVA</h1>
          <p className="mt-2 text-muted-foreground">
            Smart AI solutions for business. Get strategic insights, market
            analysis, and operational advice powered by AI.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          {clerkConfigured ? (
            <>
              <Link
                href="/sign-in"
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-6 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <Link
              href="/chat"
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Try the Assistant
            </Link>
          )}
        </div>

        {/* Custom Solutions CTA */}
        <div className="w-full rounded-xl border border-border/50 bg-card p-6 text-left">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <CodeIcon className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold">Custom Software Solutions</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                We build custom systems you own outright. Real code, fixed
                pricing, no lock-in.
              </p>
              <Link
                href="/solutions"
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                See how it works
                <ArrowRightIcon className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
