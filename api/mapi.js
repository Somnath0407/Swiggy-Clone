/**
 * Vercel Serverless Function — Swiggy /mapi proxy
 *
 * Forwards requests from the browser to Swiggy's menu API server-side,
 * bypassing CORS restrictions.
 *
 * Usage (client): fetch("/api/mapi/menu/pl?restaurantId=...&lat=...&lng=...")
 * This function: fetches https://www.swiggy.com/mapi/menu/pl?...
 */
export default async function handler(req, res) {
  const url = new URL(req.url, "http://localhost");
  // Strip /api/mapi prefix to get the Swiggy sub-path
  const subPath = url.pathname.replace(/^\/api\/mapi/, "");
  const queryString = url.search; // includes the "?"

  const targetUrl = `https://www.swiggy.com/mapi${subPath}${queryString}`;

  try {
    const swiggyRes = await fetch(targetUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        Accept: "application/json, text/plain, */*",
        "Accept-Language": "en-US,en;q=0.9",
        Referer: "https://www.swiggy.com/",
        Origin: "https://www.swiggy.com",
      },
    });

    const data = await swiggyRes.json();

    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(swiggyRes.status).json(data);
  } catch (err) {
    console.error("[mapi proxy] Error:", err.message);
    res.status(500).json({ error: "Proxy request failed", detail: err.message });
  }
}
