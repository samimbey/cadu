import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    // Support both GET (?slug=...) and POST ({slug:...})
    const reqUrl = new URL(req.url);
    const slug = reqUrl.searchParams.get('slug') || (await req.json().catch(() => ({}))).slug;

    if (!slug) {
      return Response.json({ error: 'slug required' }, { status: 400 });
    }

    const posts = await base44.asServiceRole.entities.BlogPost.filter({ slug, published: true });
    if (!posts || posts.length === 0) {
      return Response.json({ error: 'Post not found' }, { status: 404 });
    }

    const post = posts[0];
    const description = post.meta_description || post.excerpt || '';
    const postUrl = `https://cadunow.com/Blog?post=${slug}`;
    // og:url must point at this share link itself. If it points at /Blog?post=..., link-preview
    // scrapers (LinkedIn) follow it and pick up the generic /Blog title Base44 serves there.
    const shareUrl = `https://cadunow.com/functions/blogMeta?slug=${encodeURIComponent(slug)}`;
    const esc = (s) => s.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // If JSON requested (from index.html inline script), return JSON
    const accept = req.headers.get('accept') || '';
    if (accept.includes('application/json')) {
      return Response.json({ title: post.title, description });
    }

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>${esc(post.title)} | Cadu</title>
  <meta name="description" content="${esc(description)}" />
  <meta property="og:title" content="${esc(post.title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${shareUrl}" />
  <meta property="og:type" content="article" />
  ${post.cover_image_url ? `<meta property="og:image" content="${post.cover_image_url}" />` : ''}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(post.title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <script>
    // Only redirect real browsers, not crawlers
    var ua = navigator.userAgent;
    if (ua && !ua.match(/linkedinbot|twitterbot|facebookexternalhit|slackbot|bot|crawler/i)) {
      // Forward the original referrer (e.g. linkedin.com) so the site can attribute the visit.
      var src = document.referrer ? "&src=" + encodeURIComponent(document.referrer) : "";
      window.location.replace("${postUrl}" + src);
    }
  <\/script>
</head>
<body>
  <h1>${esc(post.title)}</h1>
  <p>${esc(description)}</p>
  <a href="${postUrl}">Read the full article on Cadu</a>
</body>
</html>`;

    return new Response(html, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});