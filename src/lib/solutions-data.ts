export interface ShellBuild {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  architecturePrice: number;
  infrastructurePrice: number;
  supportPrice: number;
  features: string[];
  stack: string[];
  estimatedMonthlyCost: string;
}

export const shellBuilds: ShellBuild[] = [
  {
    slug: "crm",
    title: "CRM & Client Management",
    tagline: "Know your clients. Close more deals.",
    description:
      "A complete client relationship system tailored to your workflow. Track leads, manage pipelines, log communications, and surface insights — all in a platform you own and control.",
    architecturePrice: 1500,
    infrastructurePrice: 4500,
    supportPrice: 300,
    features: [
      "Contact & company management with custom fields",
      "Deal pipeline with drag-and-drop stages",
      "Activity timeline and communication logging",
      "Task management and follow-up reminders",
      "Reporting dashboard with key metrics",
      "Role-based access for your team",
      "CSV import/export for migration",
      "Email integration and templates",
    ],
    stack: ["Next.js", "Convex", "Clerk", "Vercel", "Resend"],
    estimatedMonthlyCost: "$25 – $50",
  },
  {
    slug: "booking",
    title: "Booking & Scheduling",
    tagline: "Let clients book. Let your calendar breathe.",
    description:
      "A scheduling platform that handles availability, appointments, and reminders without the recurring SaaS fees. Clients book directly, you stay in control.",
    architecturePrice: 1500,
    infrastructurePrice: 3500,
    supportPrice: 250,
    features: [
      "Public booking page with your branding",
      "Availability management and buffer times",
      "Automated email and SMS reminders",
      "Calendar sync (Google, Outlook)",
      "Multi-service and multi-provider support",
      "Client self-service rescheduling",
      "Intake forms and pre-booking questions",
      "Stripe integration for deposits",
    ],
    stack: ["Next.js", "Convex", "Clerk", "Vercel", "Twilio", "Stripe"],
    estimatedMonthlyCost: "$20 – $45",
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Platform",
    tagline: "Your store. Your margins. Your data.",
    description:
      "A custom storefront built for your products and your process. No platform fees eating your margins, no template limitations — a store that works exactly how your business needs it to.",
    architecturePrice: 1500,
    infrastructurePrice: 6000,
    supportPrice: 400,
    features: [
      "Product catalog with variants and inventory",
      "Shopping cart and secure checkout",
      "Stripe payment processing",
      "Order management and fulfillment tracking",
      "Customer accounts and order history",
      "Discount codes and promotions",
      "SEO-optimized product pages",
      "Analytics dashboard with revenue metrics",
    ],
    stack: ["Next.js", "Convex", "Clerk", "Vercel", "Stripe", "Vercel Blob"],
    estimatedMonthlyCost: "$30 – $60",
  },
  {
    slug: "operations",
    title: "Internal Operations Dashboard",
    tagline: "See everything. Manage anything.",
    description:
      "A command center for your business operations. Consolidate data from across your tools, track KPIs, manage workflows, and give your team a single source of truth — built exactly for how you operate.",
    architecturePrice: 1500,
    infrastructurePrice: 5000,
    supportPrice: 350,
    features: [
      "Custom dashboard with real-time KPIs",
      "Workflow automation and task routing",
      "Team management and permission controls",
      "Data aggregation from external APIs",
      "Report generation and export",
      "Audit trail and activity logging",
      "Custom forms for data entry",
      "Notification system for alerts and escalations",
    ],
    stack: ["Next.js", "Convex", "Clerk", "Vercel", "Resend"],
    estimatedMonthlyCost: "$25 – $55",
  },
  {
    slug: "ai-assistant",
    title: "AI-Powered Assistant",
    tagline: "Your knowledge. Your AI. Your advantage.",
    description:
      "A custom AI assistant trained on your business data. Answer customer questions, automate support, generate content, or surface insights — powered by the latest models, owned by you.",
    architecturePrice: 1500,
    infrastructurePrice: 4000,
    supportPrice: 300,
    features: [
      "Custom AI chat interface with your branding",
      "Knowledge base ingestion and RAG pipeline",
      "Conversation history and analytics",
      "Multi-model support (Claude, GPT, Gemini)",
      "Tool calling for business actions",
      "User authentication and usage tracking",
      "Embeddable widget for your website",
      "Admin panel for knowledge management",
    ],
    stack: ["Next.js", "AI SDK", "Convex", "Clerk", "Vercel", "AI Gateway"],
    estimatedMonthlyCost: "$30 – $80 (varies with AI usage)",
  },
];

export function getShellBuild(slug: string): ShellBuild | undefined {
  return shellBuilds.find((b) => b.slug === slug);
}
