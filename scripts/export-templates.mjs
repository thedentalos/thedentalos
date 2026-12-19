// Run after next build. Export only sitemap pages, never dev HTML, analytics or RSC data.
import { load } from "cheerio";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { format } from "prettier";
import assert from "node:assert/strict";

const app = ".next/server/app";
const output = "templates";
const read = (name) => readFile(name, "utf8");
const sitemap = load(await read(join(app, "sitemap.xml.body")), { xml: true });
const pages = new Map(
  sitemap("loc")
    .map((_, el) => new URL(sitemap(el).text()).pathname)
    .get()
    .map((path) => [path, path === "/" ? "index.html" : path.slice(1) + ".html"]),
);

assert(pages.has("/"), "Run npm run templates to build the site first.");
await mkdir(output, { recursive: true });
await cp("public/brand", join(output, "assets"), { recursive: true });
await cp("src/app/favicon.ico", join(output, "assets/favicon.ico"));

const styles = new Map();
const seenTitles = new Set();
const seenDescriptions = new Set();
const anchors = new Map();
const links = [];

for (const [path, file] of pages) {
  const prefix = "../".repeat(file.split("/").length - 1);
  const $ = load(await read(join(app, file)));
  const title = $("title").text();
  const description = $('meta[name="description"]').attr("content");
  const canonical = $('link[rel="canonical"]').attr("href");
  assert.equal(new URL(canonical).pathname, path);
  assert.equal($("h1").length, 1);
  assert($("h1").text().trim() && !$("h1").closest("[hidden]").length, file);
  assert(title && !seenTitles.has(title), file);
  assert(description && !seenDescriptions.has(description), file);
  assert($('meta[property="og:image"]').length && $('meta[name="twitter:image"]').length, file);
  seenTitles.add(title);
  seenDescriptions.add(description);
  $('script[type="application/ld+json"]').each((_, el) => {
    JSON.parse($(el).text());
  });

  for (const css of $('link[rel="stylesheet"]').toArray()) {
    const source = $(css).attr("href").split("?")[0].replace("/_next/", ".next/");
    if (!styles.has(source)) {
      const name = styles.size ? `site-${styles.size}.css` : "site.css";
      const text = (await read(source)).replaceAll("/brand/", "./");
      await writeFile(join(output, "assets", name), await format(text, { parser: "css" }));
      styles.set(source, name);
    }
    $(css)
      .attr("href", prefix + "assets/" + styles.get(source))
      .removeAttr("data-precedence");
  }
  $(
    'script:not([type="application/ld+json"]),link[rel="preload"],link[rel="modulepreload"],body > div[hidden],next-route-announcer',
  ).remove();
  $("*")
    .contents()
    .filter((_, el) => el.type === "comment")
    .remove();
  $('link[rel="icon"]').attr("href", prefix + "assets/favicon.ico");
  $('link[rel="apple-touch-icon"]').attr("href", prefix + "assets/dentalos.png");
  $("head").append(`<script defer src="${prefix}assets/site.js"></script>`);

  $("a[href^='/']").each((_, el) => {
    const url = new URL($(el).attr("href"), canonical);
    assert(pages.has(url.pathname), `Missing target ${url.pathname} in ${file}`);
    if (url.hash) links.push([url.pathname, url.hash.slice(1)]);
    $(el).attr("href", prefix + pages.get(url.pathname) + url.hash);
  });
  anchors.set(
    path,
    new Set(
      $("[id]")
        .map((_, el) => el.attribs.id)
        .get(),
    ),
  );
  $("source[srcset]").each((_, el) => {
    $(el).attr(
      "srcset",
      $(el)
        .attr("srcset")
        .replaceAll("/brand/", prefix + "assets/"),
    );
  });
  for (const image of $("img").toArray()) {
    const img = $(image);
    const url = new URL(img.attr("src"), canonical);
    const source = url.searchParams.get("url") ?? url.pathname;
    assert(img.attr("alt") !== undefined && /^\/(brand|images)\/[\w.-]+$/.test(source), source);
    const filename = source.split("/").at(-1);
    if (source.startsWith("/images/")) {
      await cp(join("public", source), join(output, "assets", filename));
    }
    img.attr("src", prefix + "assets/" + filename).removeAttr("srcset sizes data-nimg style");
  }
  // Keep preview enquiries out of the production inbox.
  $(".contact-form").removeAttr("action").find("button span").text("Continue to WhatsApp");
  const html = $.html();
  assert(!/\/_next\/|formspree\.io|self\.__next/.test(html), file);
  const dest = join(output, file);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, await format(html, { parser: "html", printWidth: 105 }));
}
for (const [path, id] of links) assert(anchors.get(path).has(id), path + "#" + id);
console.log("Validated and exported %d pages to %s", pages.size, output);
