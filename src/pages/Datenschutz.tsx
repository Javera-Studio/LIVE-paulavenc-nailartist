import { useEffect } from "react";
import { Link } from "react-router-dom";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="font-serif text-xl text-foreground">{title}</h2>
      <div className="space-y-2 text-foreground/80">{children}</div>
    </section>
  );
}

const linkClass = "underline underline-offset-4 hover:text-rose";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function Mail({ address }: { address: string }) {
  return (
    <a href={`mailto:${address}`} className={linkClass}>
      {address}
    </a>
  );
}

export default function DatenschutzPage() {
  useEffect(() => {
    document.title = "Datenschutzerklärung – Paula Venc Private Nailartist Wien";
  }, []);
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-6 py-24 md:px-10 md:py-32">
        <Link
          to="/"
          className="text-xs uppercase tracking-[0.3em] text-muted-foreground transition hover:text-rose"
        >
          ← Zurück
        </Link>
        <h1 className="mt-8 break-words font-serif text-3xl text-foreground hyphens-auto sm:text-4xl md:text-5xl">
          Datenschutzerklärung
        </h1>
        <div className="gold-divider my-8" />
        <div className="space-y-8 font-light leading-relaxed text-foreground/85">
          <Section title="Wer ist verantwortlich?">
            <p>
              Paula Venc, Fichtegasse 7, 1010 Wien
              <br />
              E-Mail: <Mail address="office@paulavenc.at" />, Telefon: +43 664 2215398
            </p>
          </Section>

          <Section title="Besuch der Website">
            <p>
              Beim Aufruf werden technische Daten wie IP-Adresse, Browser, Gerät, aufgerufene Seite
              und Uhrzeit verarbeitet, damit die Website sicher angezeigt werden kann (berechtigtes
              Interesse, Art. 6 Abs. 1 lit. f DSGVO).
            </p>
            <p>
              Unsere Website läuft bei Cloudflare, Inc., 101 Townsend Street, San Francisco, CA
              94107, USA, als Auftragsverarbeiter. Daten können auch in den USA verarbeitet werden.
              Cloudflare stützt das nach eigenen Angaben auf das EU-US Data Privacy Framework und
              EU-Standardvertragsklauseln. Wir selbst speichern keine Zugriffsprotokolle; die
              Speicherdauer bei Cloudflare richtet sich nach dessen{" "}
              <ExternalLink href="https://www.cloudflare.com/privacypolicy/">
                Datenschutzrichtlinie
              </ExternalLink>
              .
            </p>
            <p>
              Die Website selbst setzt keine Cookies und verwendet keine Analyse- oder Werbedienste.
              Schriften und Bilder kommen von unserer eigenen Website.
            </p>
          </Section>

          <Section title="E-Mail und Telefon">
            <p>
              Wenn Sie uns kontaktieren, verwenden wir Ihre Angaben, um Ihr Anliegen zu bearbeiten
              (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Unser E-Mail-Postfach betreibt die IONOS SE,
              Elgendorfer Straße 57, 56410 Montabaur, Deutschland, in unserem Auftrag.
            </p>
            <p>
              Wir löschen die Daten, sobald sie nicht mehr gebraucht werden. Unterlagen mit
              steuerlicher Bedeutung bewahren wir sieben Jahre auf (§ 132 BAO).
            </p>
          </Section>

          <Section title="Termine und Gutscheine">
            <p>
              Buchungen und Gutscheinkäufe laufen über die Salonsoftware Phorest (nDevor Systems
              Ltd, 66/67 Great Strand Street, Dublin 1, D01 RW84, Irland, Datenschutz:{" "}
              <Mail address="gdprdpo@phorest.com" />
              ). Verarbeitet werden Ihre Angaben wie Name, Kontaktdaten, Termin, Leistung, Gutschein
              und Zahlung, um den Vertrag abzuwickeln (Art. 6 Abs. 1 lit. b DSGVO) und gesetzliche
              Pflichten zu erfüllen (lit. c). Ohne die erforderlichen Angaben ist keine Buchung bzw.
              kein Kauf möglich.
            </p>
            <p>
              Phorest arbeitet für uns als Auftragsverarbeiter und verarbeitet manche Daten auch in
              eigener Verantwortung. Gehostet wird bei Amazon Web Services. Eine Verarbeitung
              außerhalb der EU, insbesondere in den USA, ist nicht ausgeschlossen; Auskunft zu den
              Garantien erhalten Sie auf Anfrage. Zahlungen wickelt der Zahlungsdienstleister Stripe
              ab, der sie auch auf Betrug prüft und Daten in den USA verarbeiten kann (
              <ExternalLink href="https://stripe.com/at/privacy">
                Datenschutz bei Stripe
              </ExternalLink>
              ). Wählen Sie eine Zahlung mit Klarna, gelten zusätzlich deren Datenschutzhinweise.
            </p>
            <p>
              Wir speichern Buchungsdaten, solange sie für die Kundenbeziehung gebraucht werden, und
              Belege sieben Jahre. Mehr dazu:{" "}
              <ExternalLink href="https://www.phorest.com/privacy/">
                Datenschutz bei Phorest
              </ExternalLink>
              .
            </p>
          </Section>

          <Section title="Buchungsmenü auf unserer Website">
            <p>
              Das Menü von Phorest wird erst geladen, wenn Sie auf &bdquo;Menü laden&ldquo; klicken.
              Dann erhalten Phorest und die eingebundenen Dienste Stripe (Zahlung), OneTrust
              (Cookie-Hinweis) und Sentry (Fehlermeldungen) Daten wie Ihre IP-Adresse.
            </p>
            <p>
              Dabei bzw. beim Buchen werden Cookies und ähnliche Speicher genutzt, unter anderem für
              Ihre Cookie-Auswahl (ein Jahr), die Buchung und die Betrugsabwehr (Stripe, bis zu zwei
              Jahre). Für Statistik und Marketing fragt Phorest in einem eigenen Cookie-Hinweis nach
              Ihrer Zustimmung.
            </p>
            <p>
              Rechtsgrundlage für das Laden ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 165
              Abs. 3 TKG 2021). Sie können sie widerrufen, indem Sie die Seite neu laden und die
              Cookies in Ihrem Browser löschen. Bereits übermittelte Daten bleiben davon unberührt.
            </p>
          </Section>

          <Section title="Gezeigte Bewertungen">
            <p>
              Wir zeigen ausgewählte Bewertungen mit Vornamen und Text. Sie stammen aus unserem
              Google-Unternehmensprofil und von Treatwell (berechtigtes Interesse an der Darstellung
              unserer Arbeit, Art. 6 Abs. 1 lit. f DSGVO). Wir zeigen sie, bis wir die Website
              ändern oder Sie widersprechen. Die Echtheit der Google-Bewertungen wird nicht
              überprüft. Beim Besuch unserer Website werden keine Daten an Google oder Treatwell
              übermittelt.
            </p>
          </Section>

          <Section title="Links">
            <p>
              Links führen unter anderem zu Phorest, Google Maps, Instagram und Facebook. Erst beim
              Anklicken werden Daten an den jeweiligen Anbieter übermittelt; dann gelten dessen
              Datenschutzhinweise.
            </p>
          </Section>

          <Section title="Ihre Rechte">
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung und
              Datenübertragbarkeit. Eine Einwilligung können Sie jederzeit für die Zukunft
              widerrufen. Schreiben Sie dafür an <Mail address="office@paulavenc.at" />. Wir selbst
              treffen keine automatisierten Entscheidungen über Sie.
            </p>
            <p>
              <strong>Widerspruchsrecht:</strong> Gegen Verarbeitungen aufgrund berechtigter
              Interessen können Sie aus Gründen Ihrer besonderen Situation jederzeit widersprechen
              (Art. 21 DSGVO).
            </p>
            <p>
              Beschwerden können Sie an die Österreichische Datenschutzbehörde richten, Barichgasse
              40–42, 1030 Wien, <Mail address="dsb@dsb.gv.at" />.
            </p>
          </Section>

          <p className="text-sm text-muted-foreground">Stand: Dezember 2026</p>
        </div>
      </div>
    </main>
  );
}
