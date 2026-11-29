import { clerkMiddleware } from "@clerk/nextjs/server";

const publicRoutes = [
  process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || "/sign-in",
  process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "/sign-up",
].map((route) => new URL(route, "http://localhost").pathname.replace(/\/$/, ""));

export default clerkMiddleware(async (auth, request) => {
  const pathname = request.nextUrl.pathname;
  // `/` is a redirect-only entry point. Let its server component resolve the
  // signed-out destination so Clerk's sign-out navigation can complete without
  // the proxy intercepting the in-flight RSC request.
  const isRootRedirect = pathname === "/";
  const isPublicRoute =
    isRootRedirect ||
    publicRoutes.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`),
    );

  if (!isPublicRoute) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
