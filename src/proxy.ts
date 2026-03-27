import { type NextRequest, NextResponse } from "next/server";

const clerkConfigured = !!process.env.CLERK_SECRET_KEY;

export default async function proxy(req: NextRequest) {
  if (clerkConfigured) {
    const { clerkMiddleware, createRouteMatcher } = await import(
      "@clerk/nextjs/server"
    );
    const isProtectedRoute = createRouteMatcher([
      "/chat(.*)",
      "/api/chat(.*)",
    ]);
    return clerkMiddleware(async (auth, request) => {
      if (isProtectedRoute(request)) {
        await auth.protect();
      }
    })(req, {} as never);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
