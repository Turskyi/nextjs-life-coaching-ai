import { NextResponse } from 'next/server';
import { SITE_URL } from '../../../constants';

export async function GET() {
  const content = `User-agent: *
Allow: /
Allow: /_next/
Disallow: /goals
Disallow: /sign-in
Disallow: /sign-up
Disallow: /delete-account
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
