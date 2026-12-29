export async function onRequest(context) {
  const url = new URL(context.request.url);
  
  // 1. Set the target Vercel domain where your Python backend is deployed
  const targetHost = "paylite-standalone.vercel.app"; 
  url.hostname = targetHost;

  // 2. Clone headers and update the 'host' header so Vercel can route the request correctly
  const headers = new Headers(context.request.headers);
  headers.set("host", targetHost);

  // 3. Prepare the request options
  const options = {
    method: context.request.method,
    headers: headers,
    redirect: "follow",
  };

  // 4. Prevent GET/HEAD body TypeError by only forwarding body for mutations (POST/PUT/etc.)
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    options.body = context.request.body;
  }

  const proxyRequest = new Request(url, options);

  // 5. Fetch from Vercel and stream the response back to the client
  return fetch(proxyRequest);
}
