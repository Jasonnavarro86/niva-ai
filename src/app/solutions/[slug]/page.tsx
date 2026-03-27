import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ServerIcon,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getShellBuild, shellBuilds } from "@/lib/solutions-data";

export function generateStaticParams() {
  return shellBuilds.map((build) => ({ slug: build.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const build = getShellBuild(slug);
  if (!build) return { title: "Not Found" };
  return {
    title: `${build.title} — NIVA Custom Solutions`,
    description: build.description,
  };
}

function formatPrice(amount: number) {
  return `$${amount.toLocaleString()}`;
}

export default async function ShellBuildPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const build = getShellBuild(slug);
  if (!build) notFound();

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="text-lg font-bold tracking-tight">
            NIVA
          </Link>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            All Solutions
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/solutions"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="h-3 w-3" />
            Back to Solutions
          </Link>
          <Badge variant="outline" className="mb-4 block w-fit">
            Shell Build
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {build.title}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">{build.tagline}</p>
          <p className="mt-6 max-w-2xl text-muted-foreground">
            {build.description}
          </p>
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* Pricing Cards */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight">Pricing</h2>
          <p className="mt-2 text-muted-foreground">
            Transparent, fixed pricing for each phase. No hourly rates, no
            surprises.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <Badge variant="outline" className="w-fit">
                  Phase 1
                </Badge>
                <CardTitle className="mt-2">Architecture</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="text-3xl font-bold">
                  {formatPrice(build.architecturePrice)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Requirements, data schema, and working prototype. Yours to
                  keep — take it anywhere.
                </p>
              </CardContent>
            </Card>

            <Card className="ring-2 ring-primary/20">
              <CardHeader>
                <Badge className="w-fit">Phase 2</Badge>
                <CardTitle className="mt-2">Infrastructure</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="text-3xl font-bold">
                  {formatPrice(build.infrastructurePrice)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Full end-to-end build, deployed to your accounts, source code
                  transferred.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  Phase 3 — Optional
                </Badge>
                <CardTitle className="mt-2">Support</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="text-3xl font-bold">
                  {formatPrice(build.supportPrice)}
                  <span className="text-base font-normal text-muted-foreground">
                    /mo
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Monitoring, patches, bug fixes. Cancel anytime — your system
                  keeps running.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 rounded-lg border border-border/50 bg-card p-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                Estimated platform costs:
              </span>{" "}
              {build.estimatedMonthlyCost}/mo — these are the third-party
              platform fees (hosting, database, auth) that you pay directly.
              Not to us.
            </p>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* Features */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight">
            What&apos;s Included
          </h2>
          <p className="mt-2 text-muted-foreground">
            Everything you get with the{" "}
            {build.title.toLowerCase()} build.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {build.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-lg border border-border/50 bg-card p-4"
              >
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* Tech Stack */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight">Tech Stack</h2>
          <p className="mt-2 text-muted-foreground">
            Modern, production-grade tools with generous free tiers. You sign
            into your own accounts for each.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {build.stack.map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-2 rounded-lg border border-border/50 bg-card px-4 py-3"
              >
                <ServerIcon className="h-4 w-4 text-muted-foreground" />
                <span className="font-mono text-sm">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-4xl" />

      {/* CTA */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Card className="p-8 text-center">
            <h2 className="text-2xl font-bold">
              Start with Architecture
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              Get a complete blueprint for{" "}
              {formatPrice(build.architecturePrice)}. Use it to build with us
              — or take it to anyone.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/chat"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Talk to Our AI Assistant
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-6 text-sm font-medium transition-colors hover:bg-accent"
              >
                View All Builds
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Other builds */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-bold tracking-tight">
            Other Shell Builds
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {shellBuilds
              .filter((b) => b.slug !== build.slug)
              .slice(0, 4)
              .map((b) => (
                <Link key={b.slug} href={`/solutions/${b.slug}`}>
                  <Card
                    size="sm"
                    className="h-full transition-colors hover:ring-primary/30"
                  >
                    <CardHeader>
                      <CardTitle className="text-sm">{b.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <Badge
                          variant="outline"
                          className="font-mono text-xs"
                        >
                          {formatPrice(b.architecturePrice)}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="font-mono text-xs"
                        >
                          {formatPrice(b.infrastructurePrice)}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 px-6 py-8">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <span className="text-sm text-muted-foreground">
            NIVA — Smart AI Solutions for Business
          </span>
          <Link
            href="/solutions"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            All Solutions
          </Link>
        </div>
      </footer>
    </div>
  );
}
