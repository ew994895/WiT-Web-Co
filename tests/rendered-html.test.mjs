import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(path, "http://localhost/"), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the WiT Web Co homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Web Design &amp; Business Automation \| WiT Web Co\.<\/title>/i);
  assert.match(html, /<h1>Websites\.<br\/><span>Automations\.<\/span><\/h1>/);
  assert.match(html, /Philadelphia and the surrounding suburbs/);
  assert.match(html, /Serving Greater Philadelphia/);
  assert.match(html, /no required monthly WiT maintenance plan/i);
  assert.match(html, /source, access, documentation/);
  assert.match(html, /domain renewal, hosting, email/);
  assert.match(html, /See my work/);
  assert.match(html, /Meet Ethan/);
  assert.match(html, /href="\/contact"/);
  assert.match(html, /ejwit007@gmail\.com/);
  assert.match(html, /brand-mark/);
  assert.match(html, /indigo-ribbon\.webp/);
  assert.match(html, /href="\/work#earthware"/);
  assert.match(html, /href="\/work#games"/);
  assert.doesNotMatch(html, /AI Integrations/);
  assert.match(html, /<link(?=[^>]*\brel="canonical")(?=[^>]*\bhref="https:\/\/witwebco\.com\/?")[^>]*>/i);
  assert.match(html, /<meta(?=[^>]*\bproperty="og:site_name")(?=[^>]*\bcontent="WiT Web Co\.")[^>]*>/i);
  assert.match(html, /<meta(?=[^>]*\bproperty="og:image")(?=[^>]*\bcontent="https:\/\/witwebco\.com\/og\.png)[^>]*>/i);
  assert.match(html, /<meta(?=[^>]*\bname="twitter:card")(?=[^>]*\bcontent="summary_large_image")[^>]*>/i);
  assert.match(html, /application\/ld\+json/i);
  const business = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? "{}");
  assert.equal(business["@type"], "ProfessionalService");
  assert.deepEqual(business.areaServed, { "@type": "Place", name: "Greater Philadelphia" });
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);

  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
});

test("serves dedicated services and work pages", async () => {
  const [servicesResponse, workResponse] = await Promise.all([
    render("/services"),
    render("/work"),
  ]);

  assert.equal(servicesResponse.status, 200);
  const servicesHtml = await servicesResponse.text();
  assert.match(servicesHtml, /<title>Web Design &amp; Automation Services \| WiT Web Co\.<\/title>/i);
  assert.match(servicesHtml, /scope, timing, and quote/i);
  assert.match(servicesHtml, /Custom Tools &amp; Dashboards/i);
  assert.match(servicesHtml, /Workflow Automation/);
  assert.match(servicesHtml, /From first call to handoff/i);
  assert.doesNotMatch(servicesHtml, /AI Integrations/i);
  assert.match(servicesHtml, /Updates &amp; Website Care/i);
  assert.doesNotMatch(servicesHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""), /\$[0-9]|Suggested investment|Most popular|Usually [0-9]/i);
  assert.doesNotMatch((await (await render()).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""), /\$[0-9]|pricing|outlook\.com/i);
  assert.match(servicesHtml, /<link(?=[^>]*\brel="canonical")(?=[^>]*\bhref="https:\/\/witwebco\.com\/services")[^>]*>/i);

  assert.equal(workResponse.status, 200);
  const workHtml = await workResponse.text();
  assert.match(workHtml, /<title>Selected Projects \| WiT Web Co\.<\/title>/i);
  assert.match(workHtml, /WiT Lead Finder/);
  assert.match(workHtml, /https:\/\/wit-lead-finder\.ejwit004\.workers\.dev/);
  assert.match(workHtml, /Witty Games/);
  assert.match(workHtml, /Earthware Sustainable Goods/);
  assert.doesNotMatch(workHtml, /Roster IQ|roster-iq/);
  assert.match(workHtml, /Witty’s Website/);

  assert.match(workHtml, /business websites, personal products, and experiments/i);
  assert.match(workHtml, /Recruiting workflow automation/i);
  assert.match(workHtml, /https:\/\/witty-games\.ejwit004\.workers\.dev/i);
  assert.match(workHtml, /https:\/\/earthwaresg\.com\//i);
  assert.match(workHtml, /<link(?=[^>]*\brel="canonical")(?=[^>]*\bhref="https:\/\/witwebco\.com\/work")[^>]*>/i);
});

test("About and Contact have standalone pages and direct navigation", async () => {
  for (const [path, title, content] of [
    ["/about", "About Ethan Witkowski | WiT Web Co.", "I’m Ethan Witkowski."],
    ["/contact", "Contact | WiT Web Co.", "Email Ethan"],
  ]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(`<title>${title}</title>`));
    assert.ok(html.includes(content));
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
    assert.ok(html.includes(`href="https://witwebco.com${path}"`));
    const nav = html.match(/<nav\b[^>]*aria-label="Main navigation"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
    assert.match(nav, /href="\/"[^>]*>Home<\/a>/);
    assert.match(nav, /href="\/about"/);
    assert.match(nav, /href="\/contact"/);
    assert.doesNotMatch(nav, /href="\/#(?:about|contact)"/);
    assert.doesNotMatch(html, /<form\b/);
  }
  const contact = await (await render("/contact")).text();
  assert.match(contact, /mailto:ejwit007@gmail\.com/);
});

test("Formspree enables only the contact form and its specific browser permissions", async (t) => {
  const previousId = process.env.FORMSPREE_FORM_ID;
  t.after(() => {
    if (previousId === undefined) delete process.env.FORMSPREE_FORM_ID;
    else process.env.FORMSPREE_FORM_ID = previousId;
  });

  process.env.FORMSPREE_FORM_ID = "https://invalid.example/f/exampleid";
  const fallback = await render("/contact");
  assert.doesNotMatch(await fallback.text(), /<form\b/);
  assert.doesNotMatch(fallback.headers.get("content-security-policy") ?? "", /formspree\.io/);

  process.env.FORMSPREE_FORM_ID = "exampleid";
  const response = await render("/contact");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<form\b(?=[^>]*\baction="https:\/\/formspree\.io\/f\/exampleid")(?=[^>]*\bmethod="post")[^>]*>/);
  assert.match(html, /name="_gotcha"/);
  assert.match(html, /name="email"/);
  assert.match(html, /Workflow automation/);
  assert.match(html, /mailto:ejwit007@gmail\.com/);
  const policy = response.headers.get("content-security-policy") ?? "";
  assert.match(policy, /form-action 'self' https:\/\/formspree\.io;/);
  assert.match(policy, /connect-src 'self' https:\/\/formspree\.io;/);

  const home = await render();
  assert.doesNotMatch(home.headers.get("content-security-policy") ?? "", /formspree\.io/);
  assert.doesNotMatch(await home.text(), /<form\b/);
});

test("serves discovery metadata routes", async () => {
  const [robotsResponse, sitemapResponse] = await Promise.all([
    render("/robots.txt"),
    render("/sitemap.xml"),
  ]);

  assert.equal(robotsResponse.status, 200);
  assert.match(robotsResponse.headers.get("content-type") ?? "", /^text\/plain/i);
  assert.match(await robotsResponse.text(), /Sitemap: https:\/\/witwebco\.com\/sitemap\.xml/);

  assert.equal(sitemapResponse.status, 200);
  assert.match(sitemapResponse.headers.get("content-type") ?? "", /^application\/xml/i);
  const sitemap = await sitemapResponse.text();
  assert.match(sitemap, /<loc>https:\/\/witwebco\.com\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/witwebco\.com\/services<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/witwebco\.com\/work<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/witwebco\.com\/privacy<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/witwebco\.com\/about<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/witwebco\.com\/contact<\/loc>/);
});

test("serves a clear privacy notice", async () => {
  const response = await render("/privacy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Privacy — WiT Web Co\.<\/title>/i);
  assert.match(html, /Project inquiries/i);
  assert.match(html, /Site measurement/i);
  assert.match(html, /advertising cookies/i);
  assert.match(html, /ejwit007@gmail\.com/i);
});

test("pilot policies are public, unlisted, and excluded from search indexing", async () => {
  for (const [path, title, otherPath] of [
    ["/sms-terms", "Shift Text Pilot: SMS Terms", "/sms-privacy"],
    ["/sms-privacy", "Shift Text Pilot: Privacy Policy", "/sms-terms"],
  ]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
    const html = await response.text();
    assert.ok(html.includes(`<h1>${title}</h1>`));
    assert.match(html, /<meta(?=[^>]*name="robots")(?=[^>]*content="[^"]*noindex)[^>]*>/i);
    assert.match(html, /mailto:ejwit007@gmail\.com/);
    assert.ok(html.includes(`href="${otherPath}"`));
  }
  const terms = await (await render("/sms-terms")).text();
  assert.match(terms, /https:\/\/tally\.so\/r\/PR9xr5/);
  assert.match(terms, /Message and data rates may apply/);
  assert.match(terms, /Reply STOP/);
  assert.match(terms, /Reply HELP/);
  for (const path of ["/", "/services", "/work", "/about", "/contact", "/privacy"]) {
    const html = await (await render(path)).text();
    assert.doesNotMatch(html, /href="\/sms-(terms|privacy)/);
  }
  const sitemap = await (await render("/sitemap.xml")).text();
  assert.doesNotMatch(sitemap, /\/sms-(terms|privacy)/);
});

// Collection must stay closed while the public site directs visitors to email.
test("disabled inquiry endpoint never accepts or stores a submission", async () => {
  const { default: worker } = await import("../dist/server/index.js");
  const response = await worker.fetch(new Request("https://witwebco.com/api/inquiries", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "Test visitor", email: "test@example.com", message: "Test" }),
  }), { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { ok: false, message: "Please email ejwit007@gmail.com to discuss your project." });
});

test("public pages use Greater Philadelphia as the service area", async () => {
  for (const path of ["/", "/about", "/services", "/work", "/contact", "/privacy"]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, /Serving Greater Philadelphia/, path);
    assert.doesNotMatch(html, /west[\s-]+chester/i, path);
  }
});

test("public pages contain only the current showcase and direct contact", async () => {
  for (const path of ["/", "/work"]) {
    const html = await (await render(path)).text();
    assert.doesNotMatch(html, /wit-demo-|him-and-ham-sports-talk|Earl-Bowl|Noah Heating|KC Electric/);
    if (path === "/work") assert.match(html, /https:\/\/ew994895\.github\.io\/WittysWebsite\//);
  }
  const home = await (await render()).text();
  assert.doesNotMatch(home, /<form\b|Send inquiry/);
  assert.match(home, /mailto:ejwit007@gmail\.com/);
  const sitemap = await (await render("/sitemap.xml")).text();
  assert.doesNotMatch(sitemap, /<lastmod>/);
});


test("public aliases redirect to HTTPS without losing the path or query", async () => {
  const { default: worker } = await import("../dist/server/index.js");
  for (const origin of ["https://www.witwebco.com", "http://www.witwebco.com", "http://witwebco.com", "https://wit-web-co.ejwit004.workers.dev"]) {
    const response = await worker.fetch(new Request(`${origin}/work?source=launch&project=games`), {}, {});
    assert.equal(response.status, 308);
    assert.equal(response.headers.get("location"), "https://witwebco.com/work?source=launch&project=games");
  }
  const response = await worker.fetch(new Request("https://www.witwebco.com/api/inquiries", { method: "POST", body: "test" }), {}, {});
  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), "https://witwebco.com/api/inquiries");
});
