export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // 1. If the request is for `/api/*`, proxy it to Vercel
    if (url.pathname.startsWith("/api/")) {
      const targetHost = "paylite-standalone.vercel.app";
      url.hostname = targetHost;

      const headers = new Headers(request.headers);
      headers.set("host", targetHost);

      const options = {
        method: request.method,
        headers: headers,
        redirect: "follow",
      };

      if (request.method !== "GET" && request.method !== "HEAD") {
        options.body = request.body;
      }

      try {
        return await fetch(new Request(url, options));
      } catch (err) {
        return new Response(`Proxy Error: ${err.message}`, { status: 500 });
      }
    }

    // 2. Otherwise, serve static assets from your public/ directory
    return env.ASSETS.fetch(request);
  }
};
