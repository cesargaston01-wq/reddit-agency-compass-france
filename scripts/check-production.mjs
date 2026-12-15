// Contrôle de la version de production (après `bun run build`) : bun scripts/check-production.mjs
const mod = await import("/dev-server/dist/server/index.mjs");
const worker = mod.default;
const env = { ASSETS: { fetch: async () => new Response("asset", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };
async function hit(url) {
  const res = await worker.fetch(new Request(url, { redirect: "manual" }), env, ctx);
  const body = res.status < 300 ? await res.text() : "";
  const robots = body.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "-";
  const canonical = body.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "-";
  console.log(String(res.status).padEnd(4), url.padEnd(62), "loc=" + (res.headers.get("location") ?? "-"), "| x-robots=" + (res.headers.get("x-robots-tag") ?? "-"), "| meta=" + robots, "| can=" + canonical, "| h1=" + /<h1/.test(body));
  return body;
}
const P = "https://agencereddit.com";
for (const p of ["/", "/reddit-seo/", "/guides/", "/mentions-legales/", "/reddit-acquisition/", "/brouillons/", "/reddit-growth-hacking/", "/nexiste-pas/", "/reddit-seo", "/Reddit-Ads/", "/meilleures-agences-reddit/", "/comprendre-reddit/", "/index.html"]) await hit(P + p);
await hit("https://www.agencereddit.com/reddit-ads/");
await hit("http://id-preview--x.lovable.app/");
console.log("--- robots prod\n" + (await hit(P + "/robots.txt")));
const sm = await hit(P + "/sitemap.xml");
console.log("sitemap urls:", (sm.match(/<loc>/g) ?? []).length, "| brouillon:", /reddit-acquisition|mentions-legales|brouillons/.test(sm));
console.log("--- robots preview\n" + (await hit("https://id-preview--x.lovable.app/robots.txt")));
