# Security-Status paulavenc.at (Branch static-export-cloudflare, 24.12.2026, Vollcheck Phase A, lokal)

| Prüfpunkt | Status | Nachweis |
|---|---|---|
| npm audit | BESTANDEN | 0 Findings (vorher 21: 2 kritisch, 9 hoch, 10 moderat) |
| Build, tsc, ESLint | BESTANDEN | ohne Fehler |
| Secrets im Repo/Bundle | NICHT ANWENDBAR | keine Variablen, kein Backend |
| Drittanbieter vor Klick, Cookies, Storage | BESTANDEN | Headless-Chrome: nur eigene Domain |
| Header auf HTML, 404, Assets | BESTANDEN (lokal) | wrangler pages dev |
| Header/TLS/HTTPS auf Cloudflare | NICHT VERIFIZIERT | Vorschau bzw. Domain fehlt |
| Mixed Content | BESTANDEN | keine http://-Ressourcen; ein http://-Textlink im Impressum (ODR) |
| Datenschutzerklärung passend | FEHLGESCHLAGEN | siehe datenschutz-vorschlag.md (Freigabe nötig) |

Offen: HSTS mit includeSubDomains/preload unverändert von Vercel übernommen (vor Umschaltung alle
Subdomains auf HTTPS prüfen; autodiscover zeigt auf IONOS). `style-src 'unsafe-inline'` wegen Inline-Styles.
