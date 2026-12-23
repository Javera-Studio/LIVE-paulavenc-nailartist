# Datenschutzerklärung: Änderungsvorschlag (ENTWURF, nicht veröffentlicht)

Zur Prüfung durch Paula Venc, bei Bedarf durch eine juristische Fachperson. Keine Rechtsberatung.
**Vor dem Merge nötig:** Der heutige Text passt nicht zum neuen Stand (Treatwell lädt erst nach Klick).

## Ersetzt "Terminbuchung über externe Anbieter" und "Eingebettetes Treatwell-Buchungsmenü"
**Terminbuchung und Buchungsmenü von Treatwell.** Termine buchen Sie über Treatwell (buchung.treatwell.at).
Links dorthin öffnen die Seite von Treatwell. Das Buchungsmenü auf unserer Website wird erst geladen, wenn
Sie auf "Menü laden" klicken. Dann erhält Treatwell unter anderem Ihre IP-Adresse sowie Browser- und
Geräteinformationen. Treatwell bindet dabei weitere Dienste ein und es können Cookies gesetzt werden.
Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 165 Abs. 3 TKG 2021). Sie wirkt für den
jeweiligen Seitenaufruf; nach neuem Laden der Seite wird nichts geladen. Bereits von Treatwell gesetzte
Cookies können Sie in Ihrem Browser löschen. Datenschutzinformationen: [Link Treatwell einfügen und prüfen].

## Ersetzt "Cookies"
Unsere Website selbst setzt keine Cookies, verwendet keinen Local Storage und keine Analyse- oder
Werbedienste. Cookies können erst entstehen, wenn Sie das Treatwell-Menü laden.

## Ersetzt "Server-Logfiles" (erst ab Umschaltung auf Cloudflare gültig)
**Hosting.** Die Website wird über Cloudflare (Cloudflare, Inc., USA) ausgeliefert, das auch die
DNS-Verwaltung übernimmt. Beim Aufruf werden technisch erforderliche Daten verarbeitet (IP-Adresse,
Zeitpunkt, aufgerufene Adresse, Browserangaben), um die Website sicher bereitzustellen (Art. 6 Abs. 1
lit. f DSGVO). Eine Verarbeitung außerhalb der EU, insbesondere in den USA, ist möglich
[Grundlage prüfen: EU-U.S. Data Privacy Framework bzw. Standardvertragsklauseln laut Cloudflare-DPA].

## Weitere Anpassungen
- "TKG 2003" -> "TKG 2021".
- "Phorest" streichen, sofern nicht genutzt (mit Paula klären).
- "Kontakt per Formular": Es gibt kein Formular. Nur E-Mail und Telefon nennen; E-Mail-Anbieter IONOS.
- Rechtsgrundlagen und Speicherdauer je Verarbeitung ergänzen, "Stand"-Datum setzen.
- Google Fonts nicht erwähnen: Schriften werden jetzt von der eigenen Website geladen.

## Impressum (nur Hinweis)
Die EU-Plattform zur Online-Streitbeilegung wurde mit 20.07.2025 eingestellt; der Absatz samt Link sollte
entfallen (bitte bestätigen).

## Gemessene Datenflüsse (24.12.2026, Headless-Chrome ohne Erweiterungen)
Vor dem Klick: nur die eigene Website, keine Cookies, kein Storage.
Nach dem Klick: Treatwell (buchung, gtm, cdn1), Google (Tag Manager,
Analytics, Ads), Quantserve, mParticle, ConvertBox, Stripe, AWS WAF, polyfill-fastly.io, fonts.bunny.net;
Cookies u. a. tw_user_id, fe20-flipper-id, visitorFrom (Treatwell), m (Stripe), mc (Quantserve).
