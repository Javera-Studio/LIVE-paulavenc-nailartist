# Security-Status paulavenc.at (26.12.2026, Vollcheck Phase A, Testseite workers.dev)

| Prüfpunkt | Status | Nachweis |
|---|---|---|
| npm audit, Build, tsc, ESLint | BESTANDEN | 0 Findings, ohne Fehler |
| Secrets im Repo/Bundle | NICHT ANWENDBAR | keine Variablen, kein Backend |
| Drittanbieter, Cookies, Storage vor Klick | BESTANDEN | Headless-Chrome: nur eigene Domain |
| Header auf HTML, 404, Assets | BESTANDEN | curl auf workers.dev |
| Konsole, Layout 1440/375/320 px | BESTANDEN | nur erwarteter 404-Eintrag, kein horizontales Scrollen |
| HTTP->HTTPS, TLS, www auf paulavenc.at | NICHT VERIFIZIERT | erst nach DNS-Umstellung |
| Datenschutzerklärung/Impressum rechtlich | NICHT VERIFIZIERT | Entwurf, Prüfung offen; ODR-Link im Impressum veraltet |
