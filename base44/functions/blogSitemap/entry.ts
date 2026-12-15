import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

// Serves an XML sitemap of every published blog post.
// Submitted to Google Search Console as https://cadunow.com/functions/blogSitemap
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const posts = await base44.asServiceRole.entities.BlogPost.filter(
      { published: true },
      '-published_date',
      500,
    );

    const esc = (s: string) =>
      String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

    const day = (d?: string) => {
      if (!d) return null;
      const t = new Date(d);
      return isNaN(t.getTime()) ? null : t.toISOString().slice(0, 10);
    };

    const urls = (posts || [])
      .filter((p: any) => p.slug)
      .map((p: any) => {
        const loc = `https://cadunow.com/Blog?post=${encodeURIComponent(p.slug)}`;
        const lastmod = day(p.updated_date) || day(p.published_date);
        return `  <url>\n    <loc>${esc(loc)}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`;
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://cadunow.com/Blog</loc>\n  </url>\n${urls}\n</urlset>\n`;

    return new Response(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    return new Response(`Error building sitemap: ${(error as Error).message}`, {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
});
