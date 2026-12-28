import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isPublicRoute = createRouteMatcher([
  '/',
  '/uk',
  '/what-is-life-coaching',
  '/uk/what-is-life-coaching',
  '/life-coaching-questions',
  '/uk/life-coaching-questions',
  '/ai-life-coach',
  '/uk/ai-life-coach',
  '/privacy-android',
  '/privacy',
  '/uk/privacy',
  '/support',
  '/uk/support',
  '/about',
  '/uk/about',
  '/instruction',
  '/uk/instruction',
  '/account-deleted',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/anonymous-chat-web-en',
  '/api/anonymous-chat-web-ua',
  '/api/anonymous-chat',
  '/api/anonymous-chat-android-en',
  '/api/anonymous-chat-android-ua',
  '/api/chat-android-en',
  '/api/chat-android-ua',
  '/api/chat-ios-en',
  '/api/chat-ios-ua',
  '/api/chat-web-en',
  '/api/anonymous-chat-ios-en',
  '/api/anonymous-chat-ios-ua',
  '/api/goals',
  '/api/delete-user',
  '/sitemap.xml',
  '/robots.txt',
  '/og-image.png',
]);

export default clerkMiddleware((auth, request) => {
  if (!isPublicRoute(request)) {
    auth().protect();
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', request.nextUrl.pathname);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
