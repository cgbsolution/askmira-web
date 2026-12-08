#!/usr/bin/env node
/*
 * Checks the built site (.next) for the SEO faults found in the December 2026
 * audit, so none of them can come back unnoticed. Run after `next build`:
 *
 *   npm run build && npm run check:seo
 *
 * Fails when:
 *   - a page, the sitemap or robots.txt names the retired askmira.com domain,
 *     or a page's canonical is not on https://www.askmiraa.com;
 *   - robots.txt has a Host line, or its Sitemap line is not on askmiraa.com;
 *   - visible copy says "AskMiraa" (the brand is "Ask Miraa"; the old spelling
 *     may appear only as schema.org alternateName);
 *   - a bracketed placeholder such as "[Customer name]" is on a page;
 *   - a page has FAQPage data but fewer answers in its HTML than questions.
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const SITE = "https://www.askmiraa.com";
const APP = join(process.cwd(), ".next", "server", "app");
const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

let files;
try {
  files = htmlFiles(APP).filter((f) => !f.includes("_not-found"));
} catch {
  console.error("No build found in .next — run `npm run build` first.");
  process.exit(2);
}

const RETIRED = /askmira\.com/i; // does not match askmiraa.com
const PLACEHOLDER = /\[(Customer name|Measured result|Industry|Headcount|Name|Role, company)\]/;

for (const file of files) {
  const where = relative(APP, file);
  const html = readFileSync(file, "utf8");
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");

  if (RETIRED.test(html)) fail(where, "names askmira.com");
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonical) fail(where, "no canonical link");
  else if (!canonical[1].startsWith(SITE)) fail(where, `canonical is ${canonical[1]}`);
  if (/AskMiraa/.test(visible)) fail(where, 'visible copy says "AskMiraa"');
  if (PLACEHOLDER.test(html)) fail(where, "bracketed placeholder text");

  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(block[1]);
    } catch {
      fail(where, "JSON-LD that does not parse");
      continue;
    }
    if (data["@type"] !== "FAQPage") continue;
    const shown = (visible.match(/data-faq-answer/g) ?? []).length;
    if (shown < data.mainEntity.length) {
      fail(where, `FAQPage lists ${data.mainEntity.length} questions but only ${shown} answers are in the HTML`);
    }
  }
}

const robots = readFileSync(join(APP, "robots.txt.body"), "utf8");
if (/^host:/im.test(robots)) fail("robots.txt", "has a Host line");
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail("robots.txt", "Sitemap line is not on askmiraa.com");

const sitemap = readFileSync(join(APP, "sitemap.xml.body"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length === 0) fail("sitemap.xml", "no URLs");
for (const loc of locs) if (!loc.startsWith(SITE)) fail("sitemap.xml", `URL off the site: ${loc}`);

if (problems.length > 0) {
  console.error(`SEO check failed (${problems.length}):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`SEO check passed: ${files.length} pages, ${locs.length} sitemap URLs.`);
