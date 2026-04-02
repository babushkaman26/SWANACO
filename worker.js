export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (!env.ASSETS || typeof env.ASSETS.fetch !== "function") {
      return new Response(
        "Static assets binding is missing. In Cloudflare Workers, bind your site assets to ASSETS.",
        { status: 500, headers: { "content-type": "text/plain; charset=UTF-8" } }
      );
    }

    if (url.pathname === "/") {
      return env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
    }

    if (url.pathname === "/homepage.html") {
      return Response.redirect(new URL("/index.html", url), 301);
    }

    if (!url.pathname.includes(".") && !url.pathname.endsWith("/")) {
      const htmlUrl = new URL(`${url.pathname}.html`, url);
      const htmlResponse = await env.ASSETS.fetch(new Request(htmlUrl, request));
      if (htmlResponse.status !== 404) {
        return htmlResponse;
      }
    }

    return env.ASSETS.fetch(request);
  },
};
