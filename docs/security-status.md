# Security-Status paulavenc.at (26.12.2026, Vollcheck Phase A, Testseite workers.dev)

| Prüfpunkt | Status | Nachweis |
|---|---|---|
| npm audit, Build, tsc, ESLint | BESTANDEN | 0 Findings, ohne Fehler |
| Secrets im Repo/Bundle | NICHT ANWENDBAR | keine Variablen, kein Backend |
| Drittanbieter, Cookies, Storage vor Klick | BESTANDEN | Headless-Chrome: nur eigene Domain |
| Header auf HTML, 404, Assets | BESTANDEN | curl auf workers.dev |
| Konsole, Layout 1440/375/320 px | BESTANDEN | nur erwarteter 404-Eintrag, kein horizontales Scrollen |
| HTTP->HTTPS, TLS, www auf paulavenc.at | NICHT VERIFIZIERT | erst nach DNS-Umstellung |
| Datenschutzerklärung technisch/redaktionell | BESTANDEN | neu gefasst, Details docs/datenschutz-pruefung.md |
| Datenschutzerklärung/Impressum juristisch | NICHT VERIFIZIERT | keine anwaltliche Prüfung |

## Offen, nicht bestätigt (Stand 26.12.2026)
- Phorest: AVV mit dem Salon nicht vorliegend; Garantien für Übermittlungen außerhalb des EWR in den gelesenen
  Quellen (phorest.com/privacy, /termsandconditions) nicht genannt; Cookies der Buchungsseite nicht dokumentiert.
- AStG § 19: Gesetzeswortlaut nicht im Original geprüft.
- Gewerbebehörde: Bezeichnung laut wien.gv.at/kontakt/mba0108 korrigiert (1. und 8. Bezirk).
