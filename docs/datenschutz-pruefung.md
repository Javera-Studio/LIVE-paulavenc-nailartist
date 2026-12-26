# Datenschutzprüfung paulavenc.at (26.12.2026)

Technische und redaktionelle Prüfung, **keine anwaltliche Rechtsprüfung**.

## Technisch geprüft (Testadresse, frischer Headless-Chrome ohne Erweiterungen)
- Start, Datenschutz, Impressum: nur eigene Domain, keine Cookies, kein Local/Session Storage.
- Nach "Menü laden": www.phorest.com, phorest.com, phorest.me, paulavenc.phorest.me, cdn.cookielaw.org und
  geolocation.onetrust.com, js.stripe.com, m.stripe.com, m.stripe.network. Cookies: OptanonConsent (365 Tage),
  m (Stripe, 400 Tage); Local Storage von Phorest, Session Storage von Stripe.
- Buchungsseite direkt: zusätzlich AWSALB/AWSALBCORS (7 Tage), __stripe_mid (1 Jahr), __stripe_sid,
  phc_provider, Fehlerberichte an Sentry.
- Phorest zeigt ein eigenes Cookie-Banner; vor einer Auswahl keine Analyse-/Werbedienste gemessen.

## Nicht geprüft
- Verhalten nach "Alle Cookies akzeptieren" (nicht angeklickt).
- Buchungs- und Bezahlschritte (keine Daten eingegeben).
- Cookies des Gutscheinshops. Im normalen Chrome lud er; ein frischer Headless-Browser und curl erhielten
  von gift-cards.phorest.com "Forbidden"/403. Paula: Link im privaten Fenster am Handy testen.

## Offizielle Quellen
- Cloudflare: cloudflare.com/privacypolicy (DPF, SCC), /cloudflare-customer-dpa (Auftragsverarbeitung),
  Workers-Static-Assets erzeugen keine Worker-Logs (developers.cloudflare.com, Workers Logs).
- IONOS: AVV ist seit 19.07.2022 Teil der AGB (ionos.de/hilfe); ältere Verträge online abschließen.
- Phorest: /privacy, /security, /termsandconditions (4.6 Rollen), Support-GDPR-FAQ.
- Stripe: stripe.com/at/legal/privacy-center (DPF, SCC, Rolle je nach Zweck).
- DSB: dsb.gv.at.

## Offen (Paula bzw. Phorest)
1. Phorest: schriftlicher Auftragsverarbeitungsvertrag (keiner öffentlich gefunden).
2. Phorest: Datenstandort widersprüchlich (Datenschutzhinweis: nur EU; Support-Artikel: EU-West-1 und
   US-East-1). Garantien für Drittland und Unterauftragnehmer-Liste anfordern. Die Erklärung sagt
   "Auskunft auf Anfrage": Paula muss die Antwort dann geben können.
3. Phorest-Einstellungen: Aufbewahrung/"Auto-Forget", SMS-/E-Mail-Erinnerungen und Marketing. Werden
   Werbenachrichten versendet, fehlt ein Abschnitt dazu.
4. Werden Gesundheitsdaten (z. B. Allergien) notiert? Dann Art. 9 DSGVO ergänzen.
5. IONOS-Vertragsdatum prüfen (AVV).
6. Zustimmung der zitierten Bewertenden bzw. Nutzungsbedingungen von Google/Treatwell.
7. Klarna/weitere Zahlungsarten: im Shop prüfen, was angeboten wird.

## Vor bzw. beim Livegang
- Punkte 1 und 2 klären (größtes Risiko).
- Cloudflare-Zone: Web Analytics, Rocket Loader, Email Obfuscation, Bot Fight Mode aus; danach Cookies und
  Anfragen auf paulavenc.at erneut messen.
- Kein noindex auf paulavenc.at.

## Nachprüfung Ich-Form (26.12.2026)
Belegt aus den Antworten, die das Phorest-Menü selbst lädt: payment_provider STRIPE_PHOREST_PAY,
Online-Gutscheine aktiviert, Stornofrist 24 Stunden. Sentry wurde nur auf der Buchungsseite gemessen.

## Offene rechtliche Fragen (zusätzlich zur Liste oben)
- Klarna und Online-Anzahlungen: aus der Konfiguration nicht erkennbar (Paula im Phorest-Konto prüfen).
- Rechtsgrundlage "Einwilligung durch Klick" deckt auch technisch nötige Cookies der Buchung ab: juristisch prüfen.
- Widerruf: Cookie-Auswahl im Phorest-Banner nachträglich änderbar? Nicht geprüft.
- Löschkriterium für Buchungsdaten in der Erklärung muss zur Phorest-Einstellung passen.
- Drittlandgarantien Phorest: in der Erklärung nicht benannt, weil unbelegt (Art. 13 Abs. 1 lit. f DSGVO).
- Impressum, Verbraucherschlichtung, verwendet noch "wir".
