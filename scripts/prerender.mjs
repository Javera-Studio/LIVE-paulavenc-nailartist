// Läuft nach dem Vite-Build: rendert jede Route als fertiges HTML mit eigenen Metadaten.
// Cloudflare Pages liefert /impressum und /datenschutz direkt aus und antwortet bei
// unbekannten Adressen mit 404.html und Status 404.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const SITE = "https://paulavenc.at";
const template = readFileSync("dist/index.html", "utf8");

const pages = {
  "impressum.html": {
    path: "/impressum",
    title: "Impressum — Paula Venc Private Nailartist Wien",
    description:
      "Impressum und Unternehmensangaben von Paula Venc, Private Nailartist in 1010 Wien.",
  },
  "datenschutz.html": {
    path: "/datenschutz",
    title: "Datenschutzerklärung — Paula Venc Private Nailartist Wien",
    description:
      "Wie paulavenc.at personenbezogene Daten verarbeitet und welche Dienste genutzt werden.",
  },
  "404.html": {
    title: "Seite nicht gefunden — Paula Venc Private Nailartist Wien",
    description: "Diese Seite gibt es nicht.",
  },
};

function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Muster fehlt in index.html: ${pattern}`);
  return html.replace(pattern, value);
}

function withMarkup(html, path) {
  const markup = render(path);
  return replace(html, /<div id="root"><\/div>/, () => `<div id="root">${markup}</div>`);
}

for (const [file, { path, title, description }] of Object.entries(pages)) {
  let html = replace(template, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  for (const name of ['property="og:title"', 'name="twitter:title"']) {
    html = replace(html, new RegExp(`(${name}\\s+content=")[^"]*`), `$1${title}`);
  }
  for (const name of [
    'name="description"',
    'property="og:description"',
    'name="twitter:description"',
  ]) {
    html = replace(html, new RegExp(`(${name}\\s+content=")[^"]*`), `$1${description}`);
  }
  if (path) {
    html = replace(html, /(rel="canonical"\s+href=")[^"]*/, `$1${SITE}${path}`);
    html = replace(html, /(property="og:url"\s+content=")[^"]*/, `$1${SITE}${path}`);
  } else {
    html = replace(html, /<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
  }
  writeFileSync(`dist/${file}`, withMarkup(html, path ?? "/404"));
}

writeFileSync("dist/index.html", withMarkup(template, "/"));
rmSync("dist-ssr", { recursive: true });
