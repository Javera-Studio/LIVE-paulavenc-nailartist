# paulavenc-nailartist – Projektnotizen

One-Pager für paulavenc.at (Paula Venc – Private Nailartist Wien), gebaut von JAVERA Studio. Statisches React/Vite-SPA, Deployment (noch) über Vercel, Umzug zu Cloudflare Pages vorbereitet (kein eigenes Backend, keine API-Routes).

## Code-Qualität & Architektur-Standards

Baue dieses React-Projekt mit professionellem, wartbarem Code, aber ohne unnötige Überarchitektur. Die Website ist ein überschaubarer One-Pager für eine Nailartistin. Verwende deshalb einfache, klare und bewährte Lösungen.

Achte auf folgende Qualitätsstandards:

- TypeScript im Strict Mode
- saubere und nachvollziehbare Ordnerstruktur
- kleine, logisch getrennte Komponenten
- keine unnötigen Abstraktionen
- keine doppelten Komponenten oder Styles
- wiederverwendbare Komponenten nur dort, wo es sinnvoll ist
- klare Trennung von Präsentations- und Logik-Komponenten
- keine unnötigen useEffect- oder useState-Lösungen
- semantisches HTML
- gute Accessibility
- responsive Umsetzung
- optimierte, komprimierte Bilder (passende Formate wie WebP/AVIF, passende Größen)
- saubere Metadaten und SEO-Grundlagen
- verständliche Namen für Dateien, Komponenten und Funktionen
- keine ungenutzten Imports, Dateien oder Variablen
- keine hardcodierten Inhalte, wenn diese sinnvoll zentral gepflegt werden können
- keine großen Komponenten mit zu vielen Verantwortlichkeiten
- keine schnellen Workarounds oder KI-typischen Code-Abkürzungen

Priorisiere Lesbarkeit und Wartbarkeit vor technischer Komplexität. Der Code soll so aufgebaut sein, dass ein erfahrener Entwickler das Projekt später problemlos übernehmen, verstehen und erweitern kann.

Bevor eine Aufgabe abgeschlossen wird, prüfen:

1. Ist die Lösung einfacher möglich?
2. Gibt es doppelten Code?
3. Ist die Komponente zu groß?
4. Wird unnötig JavaScript verwendet?
5. Sind Benennung und Struktur verständlich?
6. Bleibt die bestehende Funktionalität erhalten?
7. Würde diese Lösung eine professionelle Code-Review bestehen?

Nach Änderungen immer TypeScript-, Lint- und Build-Prüfungen ausführen und gefundene Fehler beheben.

## AEO (Answer Engine Optimization) Standards für JAVERA Projekte

Canonical/Single Source of Truth: [Javera-Studio/javera-dev-standards](https://github.com/Javera-Studio/javera-dev-standards) (AEO-STANDARDS.md). Diese Kopie hier ist die für dieses Repo verbindliche, git-getrackte Fassung — bei Änderungen am Standard beide Stellen synchron halten.

Gilt zusätzlich zu den bestehenden SEO- und Security-Standards. AEO baut auf sauberem SEO auf, ersetzt es nicht — technische SEO-Basis (Sitemap, robots.txt, Ladezeit, Crawlbarkeit) bleibt Voraussetzung.

Ziel: Inhalte so strukturieren, dass ChatGPT, Google AI Overviews, Perplexity, Gemini & Co. sie direkt als Antwort extrahieren und zitieren können — nicht nur klassisches Ranking.

### 1. FAQ-Content + FAQPage-Schema (höchster Hebel, immer umsetzen)

- Jede Kunden-Landingpage bekommt einen FAQ-Abschnitt mit echten Kundenfragen — nicht generisch, sondern konkret zur Branche/zum Angebot (z. B. "Wie lange hält Permanent Make-up?", "Was kostet eine Maniküre in Wien?", "Tut PMU weh?")
- FAQ-Fragen vor Umsetzung kurz mit der Kundin abstimmen — sie kennt die tatsächlich häufig gestellten Fragen aus der Praxis
- JSON-LD `FAQPage`-Schema für jeden FAQ-Block einbauen (ergänzt die bereits bestehenden Schema-Typen LocalBusiness/BeautySalon/Service/Review)
- Nach Umsetzung: Schema mit Google Rich Results Test validieren, bevor es live geht — fehlerhaftes Schema schadet mehr als gar keins

### 2. „Answer-First"-Struktur in Content-Blöcken

- Jeder inhaltliche Abschnitt beginnt mit der direkten Antwort in 1–2 Sätzen (ca. 40–60 Wörter), erst danach Kontext, Ausschmückung, Storytelling
- Kein "Storytelling zuerst, Antwort versteckt am Ende" — das erschwert die Extraktion für KI-Engines UND ist für ungeduldige menschliche Leser genauso besser
- Gilt besonders für: Leistungsbeschreibungen, Preisangaben, Behandlungsabläufe, Vorher/Nachher-Erklärungen

### 3. Überschriften-Struktur an echten Fragen ausrichten

- H2/H3-Überschriften so formulieren, wie eine Kundin tatsächlich fragen würde — nicht "Preise", sondern "Was kostet Permanent Make-up in Wien?"
- Überschriften-Hierarchie sauber halten (H1 → H2 → H3, keine Sprünge) — hilft sowohl klassischem SEO als auch AEO-Extraktion

### 4. Strukturierte Formate statt Fließtext, wo möglich

- Preisübersichten → Tabelle, nicht Fließtext-Aufzählung
- Behandlungsschritte/Abläufe → nummerierte Liste
- Leistungsvergleiche (z. B. "Klassisches Microblading vs. Ombré Brows") → Vergleichstabelle
- Prosa-Absätze nur dort belassen, wo echte Erklärung/Storytelling nötig ist (Über-uns-Texte, Markengeschichte)

### 5. Entity-Konsistenz (NAP + Branding)

- Name, Adresse, Öffnungszeiten (NAP) müssen exakt identisch sein auf: Website, Google Business Profile, Instagram-Bio, Treatwell-Profil, Facebook
- Firmenname immer in derselben Schreibweise verwenden — keine Varianten zwischen Kanälen
- Bei jedem neuen Projekt: NAP-Konsistenz als festen Punkt in der Launch-Checkliste mit aufnehmen

### 6. Speakable-Schema (optional, für lokale Sprachsuche)

- Bei Projekten mit starkem lokalem Suchfokus: `Speakable`-Schema für kurze, klar formulierte Kernaussagen ergänzen (Adresse, Öffnungszeiten, Kernleistung)
- Kein Standard-Muss bei jedem Projekt, aber sinnvoll bei Kunden mit Fokus auf lokale/Voice-Suche

### 7. Freshness-Signal

- Sichtbares "Zuletzt aktualisiert"-Datum bei Leistungsseiten/Preislisten dort einbauen, wo technisch sinnvoll (z. B. Preisseite) — Freshness ist ein messbarer Faktor dafür, ob KI-Engines eine Seite als Zitat-Quelle wählen
- Bei Preisänderungen: Datum aktiv mit aktualisieren, nicht nur den Preis ändern

### 8. Off-Page (an Kunden weitergeben, nicht Code-Aufgabe)

- Google-Rezensionen, Treatwell-Bewertungen und Instagram-Erwähnungen aktiv fördern — zählen als externe Vertrauenssignale für KI-Engines, nicht nur für Menschen
- Bei Partnerschaften (Beauty-Akademien, Coworking Spaces): gegenseitige Erwähnungen/Verlinkungen anstoßen, wo passend

### Kurz-Checkliste bei jedem neuen Projekt

- [ ] FAQ-Sektion mit echten Kundenfragen + FAQPage-Schema
- [ ] Answer-First-Struktur in allen Haupttextblöcken
- [ ] Überschriften als natürliche Fragen formuliert
- [ ] Preise/Abläufe/Vergleiche als Liste oder Tabelle statt Fließtext
- [ ] NAP-Konsistenz über alle Kanäle geprüft
- [ ] Schema mit Google Rich Results Test validiert
- [ ] Freshness-Datum bei Preis-/Leistungsseiten, wo sinnvoll

## Security Standards für JAVERA Projekte

Canonical/Single Source of Truth: [Javera-Studio/javera-dev-standards](https://github.com/Javera-Studio/javera-dev-standards) (SECURITY-STANDARDS.md). Referenzimplementierung für den Next.js-Fall: Sibling-Repo `javera-studio` (`next.config.ts`, `src/lib/rate-limit.ts`, `src/app/api/contact/route.ts`).

**Stack in diesem Repo (Stand 26.12.2026):** Vite + React, vorgerendert, kein Backend. Hosting-Ziel: Cloudflare Workers mit statischen Assets (`wrangler.jsonc`).
Header in `public/_headers` (Cloudflare) und `vercel.json` (bis zur Abschaltung von Vercel) pflegen; HSTS weicht bewusst ab, siehe `docs/cloudflare-migration.md`.
CSP erlaubt nur eigene Quellen und `frame-src https://www.phorest.com`; Schriften sind selbst gehostet.
Das Phorest-Menü lädt erst nach Klick (`src/components/BookingMenu.tsx`), nie wieder automatisch einbetten.
Aktueller Stand: `docs/security-status.md`.

### 7. Dinge, die NICHT im Code passieren (manuell prüfen/einstellen)

| Punkt | Wo einstellen | Warum wichtig |
|---|---|---|
| **DNSSEC** | Beim Domain-Registrar | Schützt vor DNS-Spoofing/Cache-Poisoning |
| **DNS CAA-Record** | Beim DNS-Provider | Legt fest, welche CAs Zertifikate für die Domain ausstellen dürfen |
| **SSL/TLS-Zertifikat** | Bei Vercel automatisch (Let's Encrypt) | Auto-Renewal + TLS 1.3 |
| **SPF / DKIM / DMARC** | Beim E-Mail-/DNS-Provider (office@paulavenc.at) | Schützt die Domain vor E-Mail-Spoofing/Phishing |
| **Malware-/Blacklist-Scan** | Google Safe Browsing, VirusTotal, Sucuri SiteCheck | Bei jedem Webseitencheck durchführen |
| **Registrar-Zugang/2FA** | Beim Registrar | Kompromittierte Registrar-Logins sind ein häufiger Grund für gehackte Kundenseiten |
| **Treatwell-Buchungsstrecke** | Bei Treatwell | Liegt außerhalb unserer Kontrolle – dort eingegebene Kundendaten (Termine, ggf. Zahlungsdaten) werden nicht von diesem Repo verarbeitet |

## Hosting-Migration (Stand 24.12.2026)

Umzug zu Cloudflare Workers vorbereitet, live ist noch Vercel. Ablauf, DNS und Übergabe:
`docs/cloudflare-migration.md`. Paketmanager ist npm (`package-lock.json`).
