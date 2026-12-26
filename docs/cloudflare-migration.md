# Migration Vercel -> Cloudflare Workers (paulavenc.at)

Stand: 26.12.2026. Live läuft unverändert auf Vercel (`main`). Vercel bleibt erreichbar, bis die neue
Version getestet ist und Paula freigegeben hat.

## Stand
- Entwicklung: Branch `static-export-cloudflare` in Javera-Studio/LIVE-paulavenc-nailartist
- Bereinigte Kundenfassung: lokaler Branch `kunde/paulavenc-website` (ohne interne Notizen, ohne Verlauf)
- Testseite: https://paulavenc-test.javera-studio.workers.dev (JAVERA-Konto, noindex)
- Ziel: Repo paulavenc/paulavenc_website, Cloudflare-Konto von Paula, Hauptadresse https://paulavenc.at

## Workers statt Pages
Cloudflare leitet neue Pages-Projekte auf Workers um. Projekt: Worker `paulavenc-website`, statische Assets
aus `dist/`, 404 über `404.html`, Header aus `public/_headers`. Kein Worker-Code, keine Variablen.

## Kundenkonto einrichten
1. Workers & Pages -> Create -> Import a repository -> paulavenc/paulavenc_website.
2. Name `paulavenc-website` (muss zu `wrangler.jsonc` passen), Build `npm run build`,
   Deploy `npx wrangler deploy`, Produktionsbranch `main`, Builds für andere Branches aus.
3. workers.dev-Adresse testen.

## DNS-Ausgangszustand (öffentliche Abfrage 26.12.2026)
| Name | Typ | Wert | Übernehmen |
|---|---|---|---|
| @ | A | 216.198.79.1 | Vercel, erst beim Umschalten ersetzen |
| www | CNAME | df97b6f464656744.vercel-dns-017.com | Vercel, erst beim Umschalten ersetzen |
| @ | MX 10 | mx00.ionos.de | ja, E-Mail |
| @ | MX 10 | mx01.ionos.de | ja, E-Mail |
| @ | TXT | v=spf1 include:_spf-eu.ionos.com ~all | ja, E-Mail |
| _dmarc | CNAME | dmarc.ionos.de | ja, E-Mail |
| s1-ionos._domainkey | CNAME | s1.dkim.ionos.com | ja, E-Mail |
| s2-ionos._domainkey | CNAME | s2.dkim.ionos.com | ja, E-Mail |
| autodiscover | CNAME | adsredir.ionos.info | ja, E-Mail |
| _domainconnect | CNAME | _domainconnect.ionos.com | ja |

Kein DNSSEC (kein DS), kein CAA am Apex. Von außen nicht vollständig sichtbar: **vor der Umstellung den
IONOS-DNS exportieren** und abgleichen.

## Umstellung
1. Zone paulavenc.at in Paulas Konto anlegen, alle Einträge oben **DNS only** übernehmen, auch @ und www
   mit den Vercel-Werten.
2. Bei IONOS nur die Nameserver ändern. Domain und Postfächer bleiben bei IONOS.
3. Nach "Active": DNS vergleichen, E-Mail an office@paulavenc.at empfangen und senden.
4. Freigabe von Paula. Dann @-A- und www-CNAME-Eintrag löschen.
5. Worker -> Domains & Routes -> Custom Domain `paulavenc.at`.
6. www: Eintrag `AAAA www 100::` (proxied) und Redirect Rule www -> https://paulavenc.at (Pfad und Query
   behalten). **Zuerst 302**, nach 14 stabilen Tagen 301 (sonst droht beim Rückfall eine Schleife, weil Vercel
   den Apex auf www leitet).
7. Always Use HTTPS an, Minimum TLS 1.2, TLS 1.3 an, Rocket Loader, Email Obfuscation und Web Analytics aus.
8. Live prüfen (http/https, www, 404, Header, TLS 1.0/1.1 abgelehnt, Buchung, Gutschein), E-Mail testen,
   Sitemap in der Search Console einreichen.
   noindex: Auf https://paulavenc.at darf weder ein Header `X-Robots-Tag: noindex` noch ein robots-Meta-Tag
   kommen (Ausnahme 404-Seite). Die Regeln in `public/_headers` gelten nur für workers.dev/pages.dev.

## HSTS
Cloudflare-Fassung: `max-age=63072000` ohne includeSubDomains/preload (entspricht dem heutigen Apex).
autodiscover.paulavenc.at antwortet nicht über HTTPS. Domain steht nicht auf der Preload-Liste.

## Rückfallplan
Vercel-Projekt und Domains mindestens 14 Tage unverändert lassen. Im Fehlerfall: Custom Domain am Worker
entfernen, Redirect Rule deaktivieren, `A @ 216.198.79.1` und `CNAME www df97b6f464656744.vercel-dns-017.com`
(DNS only) wieder anlegen. Nameserver nicht zurückstellen.

## Abschluss
Nach 14 stabilen Tagen: Redirect auf 301, Vercel-Projekt entfernen, Testprojekt `paulavenc-test` löschen.

## Freigaben von Paula
Design samt Gutschein- und Bewertungsabschnitt, Datenschutzerklärung und Impressum, Treatwell-Angaben,
Zustimmung der zitierten Bewertenden, Umstellung DNS und Hauptadresse ohne www.
