export async function onRequest() {
  return new Response("google-site-verification: googlebb4f9789060978fe.html", {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      "x-robots-tag": "noindex"
    }
  });
}
