import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  CodeIcon,
  BuildingIcon,
  ShieldCheckIcon,
  EyeIcon,
  LayersIcon,
  WrenchIcon,
  HeadsetIcon,
  XIcon,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { shellBuilds } from "@/lib/solutions-data";

export const metadata: Metadata = {
  title: "Custom Solutions — NIVA",
  description:
    "Custom software you own outright. Architecture, infrastructure, and optional support — transparent pricing, no lock-in, real code as a business asset.",
};

function formatPrice(cents: number) {
  return `$${cents.toLocaleString()}`;
}

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="text-lg font-bold tracking-tight">
            NIVA
          </Link>
          <Link
            href="#contact"
            className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-6">
            Custom Software Development
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Your Code.{" "}
            <span className="text-muted-foreground">Your Business.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            We build custom software systems that you own outright. No monthly
            developer fees, no platform lock-in, no black boxes. Real code
            that&apos;s a real business asset.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="#builds"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              See Shell Builds
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="#process"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-6 text-sm font-medium transition-colors hover:bg-accent"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* Ownership & Transparency */}
      <section className="px-6 py-20 sm:py-24" id="ownership">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your Platforms, Not Ours
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              You sign into your own accounts. You own every line of code. We
              just get access to build. When we&apos;re done, everything is
              yours — no strings, no subscriptions to us, no lock-in.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <EyeIcon className="h-5 w-5 text-muted-foreground" />
                  Full Transparency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  You see the code, the accounts, and the costs. No hidden
                  fees, no mystery invoices. We show you exactly what each
                  platform costs per month before we start.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheckIcon className="h-5 w-5 text-muted-foreground" />
                  You Own Everything
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  The code, the data, the accounts — it&apos;s all under your
                  name. Walk away anytime. Hire another team. Your system keeps
                  running regardless.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LayersIcon className="h-5 w-5 text-muted-foreground" />
                  Modern Stack, Low Cost
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We use platforms with generous free tiers and transparent
                  pricing. Most clients pay{" "}
                  <span className="font-medium text-foreground">
                    $20 – $80/mo
                  </span>{" "}
                  in platform costs to run their entire system.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Stack overview */}
          <div className="mt-12 rounded-xl border border-border/50 bg-card p-6">
            <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
              The Stack Your System Runs On
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  name: "Vercel",
                  role: "Hosting & deployment",
                  cost: "Free – $20/mo",
                },
                {
                  name: "Convex",
                  role: "Database & backend",
                  cost: "Free – $25/mo",
                },
                {
                  name: "Clerk",
                  role: "Authentication",
                  cost: "Free – $25/mo",
                },
                {
                  name: "Stripe",
                  role: "Payments (if needed)",
                  cost: "2.9% + 30c/txn",
                },
              ].map((tool) => (
                <div key={tool.name} className="flex flex-col gap-1">
                  <span className="font-mono text-sm font-medium">
                    {tool.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {tool.role}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/70">
                    {tool.cost}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* 3-Phase Process */}
      <section className="px-6 py-20 sm:py-24" id="process">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Three Phases. Total Clarity.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Every project follows the same straightforward path. You know
              what you&apos;re getting, what it costs, and when it&apos;s done
              — before you commit.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {/* Phase 1 */}
            <Card className="relative">
              <CardHeader>
                <Badge variant="outline" className="w-fit">
                  Phase 1
                </Badge>
                <CardTitle className="mt-2 text-xl">Architecture</CardTitle>
                <CardDescription>
                  The blueprint for your system
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="text-3xl font-bold">$1,500</div>
                <p className="text-sm text-muted-foreground">
                  We deliver a complete technical specification: requirements
                  document, data schema, and a working prototype. This is your
                  framework — you can take it to any developer, or move to
                  Phase 2 with us.
                </p>
                <ul className="space-y-2">
                  {[
                    "Requirements & scope document",
                    "Data schema and architecture diagram",
                    "Interactive prototype",
                    "Platform recommendations with costs",
                    "Yours to keep, no obligation to continue",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Phase 2 */}
            <Card className="relative ring-2 ring-primary/20">
              <CardHeader>
                <Badge className="w-fit">Phase 2</Badge>
                <CardTitle className="mt-2 text-xl">Infrastructure</CardTitle>
                <CardDescription>
                  The white-glove build
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="text-3xl font-bold">
                  Fixed Price
                  <span className="ml-2 text-base font-normal text-muted-foreground">
                    (varies by system)
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  A one-time, fixed price for an end-to-end build. No hourly
                  rates, no scope creep surprises. We build fast, we build
                  right, and we hand you the keys when it&apos;s done.
                </p>
                <ul className="space-y-2">
                  {[
                    "Full end-to-end development",
                    "Fixed price — no hourly billing",
                    "Deployed to your own accounts",
                    "Source code fully transferred",
                    "Documentation and handoff walkthrough",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Phase 3 */}
            <Card className="relative">
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  Phase 3 — Optional
                </Badge>
                <CardTitle className="mt-2 text-xl">Support</CardTitle>
                <CardDescription>
                  Hands-off maintenance
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="text-3xl font-bold">
                  Monthly
                  <span className="ml-2 text-base font-normal text-muted-foreground">
                    (optional)
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  For teams that want peace of mind. We handle updates,
                  monitoring, and fixes so you can focus on running your
                  business. Completely optional — your system runs fine
                  without it.
                </p>
                <ul className="space-y-2">
                  {[
                    "Platform monitoring and uptime checks",
                    "Security patches and dependency updates",
                    "Bug fixes and minor adjustments",
                    "Priority response for issues",
                    "Cancel anytime — your system keeps running",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* Real Code vs No-Code */}
      <section className="px-6 py-20 sm:py-24" id="code-vs-nocode">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Worth Its Weight in Code
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              There&apos;s a clear difference between a custom-built system you
              own and a black-box platform that owns you.
            </p>
          </div>

          <div className="mt-16 overflow-hidden rounded-xl border border-border/50">
            <div className="grid lg:grid-cols-2">
              {/* Custom Code column */}
              <div className="border-b border-border/50 p-8 lg:border-b-0 lg:border-r">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <CodeIcon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Custom Code</h3>
                    <p className="text-sm text-muted-foreground">What we build</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {[
                    "You own the source code — it's a business asset",
                    "Runs on your accounts, your terms",
                    "Unlimited customization, no platform constraints",
                    "Scale without per-seat or usage penalties",
                    "Take it to any developer, anytime",
                    "Real intellectual property you can sell or license",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* No-Code column */}
              <div className="p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <LayersIcon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-muted-foreground">
                      Black-Box Platforms
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Replit, Lovable, Spark, Base44, etc.
                    </p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {[
                    "Code lives on their platform — not yours",
                    "Limited customization within their constraints",
                    "Recurring fees that grow with your usage",
                    "Vendor lock-in: can't easily migrate away",
                    "No source code access or true ownership",
                    "Your business depends on their uptime and roadmap",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-destructive/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* Firm vs Freelancer */}
      <section className="px-6 py-20 sm:py-24" id="firm">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                A Firm, Not a Freelancer
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We&apos;ve all heard the story: you hire a friend of a friend,
                pay upfront, and the project never launches. We&apos;re not
                that. We&apos;re an established firm that gets your dream
                system across the finish line.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card size="sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <BuildingIcon className="h-4 w-4 text-muted-foreground" />
                    Established Firm
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Professional processes, accountability, and a reputation we
                    stand behind.
                  </p>
                </CardContent>
              </Card>
              <Card size="sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <WrenchIcon className="h-4 w-4 text-muted-foreground" />
                    Projects That Ship
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    We don&apos;t ghost. Fixed scope, fixed price, clear
                    timeline. Your system gets built and deployed.
                  </p>
                </CardContent>
              </Card>
              <Card size="sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <HeadsetIcon className="h-4 w-4 text-muted-foreground" />
                    Ongoing Partnership
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    We&apos;re here after launch. Optional support, future
                    enhancements, or just a call when you need advice.
                  </p>
                </CardContent>
              </Card>
              <Card size="sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <ShieldCheckIcon className="h-4 w-4 text-muted-foreground" />
                    Professional Care
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Production-grade code, security best practices, and
                    documentation you can hand to any future team.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* Shell Builds */}
      <section className="px-6 py-20 sm:py-24" id="builds">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Shell Builds
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Pre-scoped system types with transparent pricing. Pick one that
              fits, or use them as a starting point for something custom.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shellBuilds.map((build) => (
              <Link key={build.slug} href={`/solutions/${build.slug}`}>
                <Card className="h-full transition-colors hover:ring-primary/30">
                  <CardHeader>
                    <CardTitle>{build.title}</CardTitle>
                    <CardDescription>{build.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {build.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="font-mono text-xs">
                        Architecture {formatPrice(build.architecturePrice)}
                      </Badge>
                      <Badge variant="secondary" className="font-mono text-xs">
                        Build {formatPrice(build.infrastructurePrice)}
                      </Badge>
                    </div>
                  </CardContent>
                  <CardFooter className="justify-between">
                    <span className="text-xs text-muted-foreground">
                      Platform costs: {build.estimatedMonthlyCost}/mo
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-muted-foreground" />
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* CTA */}
      <section className="px-6 py-20 sm:py-24" id="contact">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Build Something Real?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start with Architecture. Get a complete blueprint for $1,500. Take
            it anywhere — or let us build the whole thing.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/chat"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Talk to Our AI Assistant
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Or email us directly to start a conversation about your project.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 px-6 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="text-sm text-muted-foreground">
            NIVA — Smart AI Solutions for Business
          </span>
          <Link
            href="/"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
        </div>
      </footer>
    </div>
  );
}
