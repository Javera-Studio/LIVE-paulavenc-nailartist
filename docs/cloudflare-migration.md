# Migration Vercel -> Cloudflare Pages (paulavenc.at)

Stand: 24.12.2026. Branch `static-export-cloudflare`. Live läuft unverändert auf Vercel.
Hauptadresse laut Vorgabe: **https://paulavenc.at** (bisher leitet der Apex auf www; das dreht sich um).

## Projekt
Vite + React, beim Build vorgerendert (SSG). Kein Backend, keine Umgebungsvariablen.
`npm ci && npm run build` -> `dist/`, Node 22 (`.nvmrc`). Header: `public/_headers` (gleich `vercel.json`).

## Testumgebung (JAVERA-Konto, Direct Upload)
Keine Git-Integration: so bleibt das Repository frei für das Kundenkonto.

    npx wrangler login
    npx wrangler whoami                      # richtiges Konto prüfen
    npx wrangler pages project create paulavenc-test --production-branch main
    npm ci && npm run build
    npx wrangler pages deploy dist --project-name paulavenc-test --branch preview

Nur die pages.dev-Adresse verwenden, keine Custom Domain. Previews tragen `X-Robots-Tag: noindex`.

## Übergabe ins Kundenkonto
1. GitHub-Konto für Paula (eigene E-Mail, 2FA).
2. Cloudflare-Konto für Paula (eigene E-Mail, 2FA); JAVERA bei Bedarf als Mitglied einladen.
3. Repository an Paulas Konto übertragen (Settings -> Transfer). Vorher: Vercel-Verbindung beachten; die
   Übertragung kann die Vercel-Deployments unterbrechen. Alternative ohne Risiko bis zum Umzug: unabhängige
   Kopie (`git clone --mirror`, `git push --mirror` in ein neues, privates Repo). Ein Fork ist nicht nötig.
4. Im Kundenkonto: Workers & Pages -> Pages -> Connect to Git; Production branch `main`, Preset Vite,
   Build `npm run build`, Output `dist`, keine Variablen, Web Analytics aus. (Ein Direct-Upload-Projekt
   lässt sich nicht nachträglich auf Git umstellen, deshalb neu anlegen.)
5. Vergleich Test/Kunde: gleicher Commit, gleiche Asset-Dateinamen im HTML, `curl -I` auf /, /impressum,
   /gibtsnicht (404) und eine JS-Datei; Sichtprüfung Desktop und Handy.

## DNS-Ausgangszustand (öffentliche Abfrage 23.12.2026)
| Name | Typ | Wert |
|---|---|---|
| @ | NS | ns1077.ui-dns.de, ns1034.ui-dns.com, ns1069.ui-dns.org, ns1022.ui-dns.biz |
| @ | A | 216.198.79.1 (Vercel) |
| www | CNAME | df97b6f464656744.vercel-dns-017.com |
| @ | MX 10 | mx00.ionos.de / mx01.ionos.de |
| @ | TXT | v=spf1 include:_spf-eu.ionos.com ~all |
| _dmarc | CNAME | dmarc.ionos.de (v=DMARC1; p=none;) |
| s1-ionos._domainkey | CNAME | s1.dkim.ionos.com |
| s2-ionos._domainkey | CNAME | s2.dkim.ionos.com |
| autodiscover | CNAME | adsredir.ionos.info |
| _domainconnect | CNAME | _domainconnect.ionos.com |

HTTP bisher: http -> https 308; Apex -> www 307 (HSTS max-age=63072000); www 200.

## DNS-Umstellung
1. **IONOS-DNS vollständig exportieren** (bzw. jeden Eintrag abfotografieren) und mit der Tabelle abgleichen.
   Weitere DKIM-Selektoren und Subdomains sind von außen nicht sichtbar.
2. **DNSSEC prüfen:** am 23.12.2026 kein DS/DNSKEY. Kurz vor der Umstellung erneut prüfen; falls aktiv,
   erst deaktivieren und 48 h warten.
3. Zone im Kundenkonto anlegen, alle Einträge übernehmen, **alles "DNS only"** (auch @ und www).
4. Nur die Nameserver bei IONOS ändern (Domain und Postfächer bleiben dort).
5. Nach "Active": DNS vergleichen; **E-Mail an office@paulavenc.at empfangen und von dort senden**.
6. Später umschalten: Pages -> Custom domains `paulavenc.at` und `www.paulavenc.at`.
7. Redirect Rule: Hostname = www.paulavenc.at -> 301 auf concat("https://paulavenc.at", http.request.uri.path),
   Query beibehalten.
8. Always Use HTTPS an, Minimum TLS 1.2, TLS 1.3 an, Rocket Loader und Email Obfuscation aus,
   HSTS nicht zusätzlich in der Zone setzen.
9. Sofort Phase B laut JAVERA-Security-Check (HTTP/HTTPS, www, 404, Header, TLS 1.0/1.1 abgelehnt).
10. Google Search Console: Sitemap https://paulavenc.at/sitemap.xml einreichen.

## Rollback
Vercel-Projekt mindestens 14 Tage aktiv lassen. Custom Domains in Pages entfernen, @ und www in der
Cloudflare-Zone auf die Vercel-Werte oben (DNS only), Redirect Rule deaktivieren. Vorher in Vercel prüfen, dass
beide Domains noch zugeordnet sind. Nameserver nicht zurückstellen (wirkt erst nach Stunden).

## Abschluss
Nach 14 stabilen Tagen: Vercel-Domains entfernen, Git-Verbindung trennen, Projekt löschen, `vercel.json`
entfernen, Testprojekt `paulavenc-test` im JAVERA-Konto löschen.

## Zustimmung von Paula nötig
Zwei-Klick-Lösung (Menü erst nach Klick), Datenschutzerklärung und Impressum (`datenschutz-vorschlag.md`),
Konten und Repository-Übertragung, Umstellung DNS und Hauptadresse ohne www, Veröffentlichung.
**Vor dem Merge nach main:** Er veröffentlicht sofort auf Vercel. Canonical zeigt schon auf den Apex; in
Vercel daher gleichzeitig `paulavenc.at` als Hauptdomain setzen oder erst beim Umzug mergen.
