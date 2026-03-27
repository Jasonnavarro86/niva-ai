import { SparklesIcon } from "lucide-react";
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
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        <SparklesIcon className="h-12 w-12 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">NIVA</h1>
          <p className="mt-2 text-muted-foreground">
            Smart AI solutions for business. Get strategic insights, market
            analysis, and operational advice powered by AI.
          </p>
        </div>
        <div className="flex gap-3">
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
      </div>
    </div>
  );
}
