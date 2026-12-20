// Keep the event page isolated from OrderDesk's navigation and styles.
export function GET(request: Request) {
  const host = new URL(request.url).hostname;
  if (host !== "orderdeskpos.in" && host !== "www.orderdeskpos.in") {
    return new Response("Not found", { status: 404 });
  }

  return new Response(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The Countdown · Konfed Media × Cheekoo’s Cafe · 31 Dec</title>
  <link rel="canonical" href="https://konfedmedia.com/">
  <style>
    body { margin: 0; background: #171922 }
    iframe { display: block; width: 100%; height: 100vh; height: 100dvh; border: 0 }
  </style>
</head>
<body>
  <iframe title="The Countdown at Cheekoos Backyards" src="https://konfedmedia.com/"
    sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation"></iframe>
</body>
</html>`, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
