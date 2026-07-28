/**
 * Vercel Serverless Function — Swiggy /dapi proxy
 *
 * Forwards requests from the browser to Swiggy's restaurant listing API
 * server-side, bypassing CORS restrictions.
 *
 * Usage (client): fetch("/api/dapi/restaurants/list/v5?lat=...&lng=...")
 * This function: fetches https://www.swiggy.com/dapi/restaurants/list/v5?...
 */
export default async function handler(req, res) {
  // Extract the sub-path after /api/dapi and the query string
  const url = new URL(req.url, "http://localhost");
  // req.url will be like /api/dapi/restaurants/list/v5?lat=...
  // Strip the /api/dapi prefix to get the actual Swiggy path
  const subPath = url.pathname.replace(/^\/api\/dapi/, "");
  const queryString = url.search; // includes the "?"

  const targetUrl = `https://www.swiggy.com/dapi${subPath}${queryString}`;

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

    // Forward Swiggy's response to the browser
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(swiggyRes.status).json(data);
  } catch (err) {
    console.error("[dapi proxy] Error:", err.message);
    res.status(500).json({ error: "Proxy request failed", detail: err.message });
  }
}
