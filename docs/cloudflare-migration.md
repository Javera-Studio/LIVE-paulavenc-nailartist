# Migration Vercel -> Cloudflare Pages (paulavenc.at)

Stand: 23.12.2026. Vorbereitet im Branch `static-export-cloudflare` (nur lokal). Live laeuft unveraendert auf Vercel.

## Vorab
- [ ] Zustimmung von Paula (Hosting-, DNS- und ggf. Datenschutztext-Aenderung)
- [ ] Cloudflare-Konto auf Paulas Namen, Zugang zu IONOS
- [ ] Vercel: keine nur im Dashboard gesetzten Redirects, Env-Variablen, Analytics (NICHT VERIFIZIERT)

## Ausgangszustand HTTP (23.12.2026)
| Aufruf | Antwort |
|---|---|
| http://paulavenc.at | 308 -> https://paulavenc.at |
| https://paulavenc.at (+ Pfad) | 307 -> https://www.paulavenc.at (+ Pfad), HSTS max-age=63072000 |
| http://www.paulavenc.at | 308 -> https |
| https://www.paulavenc.at | 200, Header wie in vercel.json |

Unbekannte Pfade (auch /robots.txt, /sitemap.xml) liefern die SPA mit 200; bei Pages genauso (kein 404.html).
Lokaler Build von main erzeugt dieselben JS/CSS-Dateinamen wie live.

## DNS-Ausgangszustand (oeffentliche Abfrage; zusaetzlich IONOS-Export sichern!)
| Name | Typ | Wert |
|---|---|---|
| @ | NS | ns1077.ui-dns.de, ns1034.ui-dns.com, ns1069.ui-dns.org, ns1022.ui-dns.biz |
| @ | A | 216.198.79.1 (Vercel) |
| www | CNAME | df97b6f464656744.vercel-dns-017.com |
| @ | MX 10 | mx00.ionos.de |
| @ | MX 10 | mx01.ionos.de |
| @ | TXT | v=spf1 include:_spf-eu.ionos.com ~all |
| _dmarc | CNAME | dmarc.ionos.de (v=DMARC1; p=none;) |
| s1-ionos._domainkey | CNAME | s1.dkim.ionos.com |
| s2-ionos._domainkey | CNAME | s2.dkim.ionos.com |
| autodiscover | CNAME | adsredir.ionos.info |
| _domainconnect | CNAME | _domainconnect.ionos.com |

Kein DS/DNSKEY (DNSSEC aus), kein CAA, kein AAAA. Weitere DKIM-Selektoren oder Subdomains sind von aussen
nicht auffindbar: im IONOS-Export pruefen.

## Schritt 1: Code und Pages-Projekt (ohne Domain, ohne Risiko)
1. Branch pushen, PR gegen main. Achtung: ein Merge nach main loest noch ein Vercel-Deployment aus.
2. Cloudflare -> Workers & Pages -> Pages -> Connect to Git (Repo Javera-Studio/LIVE-paulavenc-nailartist).
   Die Cloudflare-GitHub-App braucht Zugriff auf das Repo.
3. Production branch `main`, Preset Vite, Build `npm run build`, Output `dist`, keine Variablen.
   Web Analytics nicht aktivieren.
4. Preview des Branches testen: Seiten, Video, Galerie, Treatwell-Menue, Header, Konsole, Handy.
5. PR mergen (Freigabe), Production-Build pruefen.

## Schritt 2: DNS zu Cloudflare, Website noch auf Vercel
1. Zone anlegen (Free). Alle Eintraege oben anlegen bzw. den Import Zeile fuer Zeile vergleichen.
2. ALLE Eintraege auf "DNS only", auch @ und www.
3. Bei IONOS nur die Nameserver aendern (kein Domaintransfer, Postfaecher bleiben).
4. Nach "Active": DNS vergleichen, Website pruefen, E-Mail senden UND empfangen.

## Schritt 3: Umschalten auf Pages
1. Pages -> Custom domains: www.paulavenc.at hinzufuegen (ersetzt den Vercel-CNAME).
2. Apex: A @ 192.0.2.1, Proxy an.
3. Redirect Rule: Hostname = paulavenc.at -> 301 auf concat("https://www.paulavenc.at", http.request.uri.path),
   Query-String beibehalten.
4. SSL/TLS: Always Use HTTPS an, Minimum TLS 1.2, TLS 1.3 an. Rocket Loader und Email Obfuscation aus.
5. Direkt danach Phase B laut javera-security-check.md (inkl. TLS 1.0/1.1 wird abgelehnt).
   HSTS: kommt aus public/_headers; nicht zusaetzlich in der Zone setzen. Die Apex-Weiterleitung hat dann
   voraussichtlich keinen HSTS-Header (bisher vorhanden): in Phase B pruefen und entscheiden.

## Rollback
Vercel-Projekt 14 Tage aktiv lassen. In der Cloudflare-Zone @ und www wieder auf die Vercel-Werte oben
(DNS only) und die Redirect Rule deaktivieren. Nameserver dafuer nicht zurueckstellen.

## Nach 14 stabilen Tagen
vercel.json entfernen, Vercel-Projekt loeschen, CLAUDE.md (Hosting/Header) aktualisieren.

## Offen: Datenschutzerklaerung
Nennt keinen Hoster. Vorschlag: Abschnitt zu Cloudflare (Hosting/CDN/DNS, Verarbeitung auch in den USA
moeglich), vor Schritt 3, nur nach Freigabe.
