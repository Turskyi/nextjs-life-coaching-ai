import { NextResponse } from 'next/server';
import { SITE_URL } from '../../../constants';

export async function GET() {
  const LAST_MODIFIED = '2025-02-01T00:00:00.000Z';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}" />
  </url>
  <url>
    <loc>${SITE_URL}/uk</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}" />
  </url>
  <url>
    <loc>${SITE_URL}/what-is-life-coaching</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/what-is-life-coaching" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/what-is-life-coaching" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/what-is-life-coaching" />
  </url>
  <url>
    <loc>${SITE_URL}/uk/what-is-life-coaching</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/what-is-life-coaching" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/what-is-life-coaching" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/what-is-life-coaching" />
  </url>
  <url>
    <loc>${SITE_URL}/life-coaching-questions</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/life-coaching-questions" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/life-coaching-questions" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/life-coaching-questions" />
  </url>
  <url>
    <loc>${SITE_URL}/uk/life-coaching-questions</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/life-coaching-questions" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/life-coaching-questions" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/life-coaching-questions" />
  </url>
  <url>
    <loc>${SITE_URL}/ai-life-coach</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/ai-life-coach" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/ai-life-coach" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/ai-life-coach" />
  </url>
  <url>
    <loc>${SITE_URL}/uk/ai-life-coach</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/ai-life-coach" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/ai-life-coach" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/ai-life-coach" />
  </url>
  <url>
    <loc>${SITE_URL}/support</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/support" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/support" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/support" />
  </url>
  <url>
    <loc>${SITE_URL}/uk/support</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/support" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/support" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/support" />
  </url>
  <url>
    <loc>${SITE_URL}/about</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/about" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/about" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/about" />
  </url>
  <url>
    <loc>${SITE_URL}/uk/about</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/about" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/about" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/about" />
  </url>
  <url>
    <loc>${SITE_URL}/privacy</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/privacy" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/privacy" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/privacy" />
  </url>
  <url>
    <loc>${SITE_URL}/uk/privacy</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/privacy" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/privacy" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/privacy" />
  </url>
  <url>
    <loc>${SITE_URL}/instruction</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/instruction" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/instruction" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/instruction" />
  </url>
  <url>
    <loc>${SITE_URL}/uk/instruction</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/instruction" />
    <xhtml:link rel="alternate" hreflang="uk" href="${SITE_URL}/uk/instruction" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/instruction" />
  </url>
  <url>
    <loc>${SITE_URL}/privacy-android</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
