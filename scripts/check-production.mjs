// Contrôle de la version de production (après `bun run build`) : bun scripts/check-production.mjs
// Chemin relatif au script : fonctionne quel que soit le dossier du projet.
const mod = await import(new URL("../dist/server/index.mjs", import.meta.url).href);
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
for (const p of ["/", "/reddit-seo/", "/guides/", "/mentions-legales/", "/reddit-acquisition/", "/annuaire-subreddits-francophones/", "/observatoire-reddit-france/", "/brouillons/", "/reddit-growth-hacking/", "/nexiste-pas/", "/reddit-seo", "/Reddit-Ads/", "/meilleures-agences-reddit/", "/comprendre-reddit/", "/index.html"]) await hit(P + p);
await hit("https://www.agencereddit.com/reddit-ads/");
await hit("http://agencereddit.com/reddit-ads/");
await hit("http://www.agencereddit.com/Reddit-Ads");
await hit("http://id-preview--x.lovable.app/");
console.log("--- robots prod\n" + (await hit(P + "/robots.txt")));
const sm = await hit(P + "/sitemap.xml");
console.log("sitemap urls:", (sm.match(/<loc>/g) ?? []).length, "| brouillon:", /reddit-acquisition|mentions-legales|brouillons/.test(sm));
console.log("--- robots preview\n" + (await hit("https://id-preview--x.lovable.app/robots.txt")));

// --- Audit du HTML initial (sans JavaScript) de chaque page du sitemap ---
const quiet = async (url) => {
  const res = await worker.fetch(new Request(url, { redirect: "manual" }), env, ctx);
  return { status: res.status, body: res.status < 300 ? await res.text() : "", headers: res.headers };
};
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const seen = { title: new Map(), description: new Map() };
const internal = new Set();
const problems = [];
for (const url of urls) {
  const { status, body, headers } = await quiet(url);
  const text = (re) => body.match(re)?.[1] ?? "";
  const title = text(/<title>([^<]*)<\/title>/);
  const description = text(/<meta name="description" content="([^"]*)"/);
  const h1 = (body.match(/<h1[\s>]/g) ?? []).length;
  const canonicals = [...body.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
  const fail = (message) => problems.push(`${url} : ${message}`);
  if (status !== 200) fail(`statut ${status}`);
  if (!url.startsWith("https://agencereddit.com/")) fail("URL hors domaine canonique");
  if (h1 !== 1) fail(`${h1} balises h1`);
  if (!title) fail("title absent");
  if (!description) fail("description absente");
  if (canonicals.length !== 1 || canonicals[0] !== url) fail(`canonical ${canonicals.join(",") || "absente"}`);
  if (!/<html[^>]* lang="fr"/.test(body)) fail("lang fr absent");
  if (/name="robots" content="[^"]*noindex/.test(body) || headers.get("x-robots-tag")) fail("page du sitemap non indexable");
  for (const key of ["title", "description"]) {
    const value = key === "title" ? title : description;
    if (seen[key].has(value)) fail(`${key} dupliqué avec ${seen[key].get(value)}`);
    seen[key].set(value, url);
  }
  const ld = [...body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ld.length) fail("JSON-LD absent");
  for (const block of ld) {
    try {
      JSON.parse(block[1]);
    } catch {
      fail("JSON-LD invalide");
    }
  }
  if (!/property="og:image"/.test(body) || !/name="twitter:card"/.test(body)) fail("Open Graph ou Twitter incomplet");
  for (const m of body.matchAll(/<a[^>]* href="(\/[^"#?]*)/g)) internal.add(m[1]);
}
for (const path of internal) {
  const { status } = await quiet(P + path);
  if (status !== 200) problems.push(`lien interne ${path} : statut ${status}`);
}
console.log(`--- audit HTML : ${urls.length} pages, ${internal.size} liens internes distincts, ${problems.length} problème(s)`);
for (const problem of problems) console.log("  ✗ " + problem);

// --- Accueil : classement visible et données structurées alignés, sans millésime ---
const home = (await quiet(P + "/")).body;
const graph = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
const list = graph.find((node) => node["@type"] === "ItemList");
const visible = [...home.matchAll(/<h3 id="([a-z-]+)-titre"[^>]*>([^<]*)/g)].slice(0, 6).map((m) => m[2].split(" — ")[0]);
console.log("ItemList :", list.name, "|", list.itemListElement.map((item) => item.name).join(" > "));
console.log("Visible  :", visible.join(" > "));
console.log("alignés :", JSON.stringify(visible) === JSON.stringify(list.itemListElement.map((item) => item.name)), "| millésime dans le head ou le h1 :", /(<title>|name="description"|og:title|og:description|<h1)[^>]*>?[^<]*20\d\d/.test(home.split("<main")[0] + (home.match(/<h1[^>]*>[^<]*/)?.[0] ?? "")), "| « 2027 » dans la page :", (home.match(/2027/g) ?? []).length);
if (problems.length) process.exit(1);
