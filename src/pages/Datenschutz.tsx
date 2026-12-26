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

export default function DatenschutzPage() {
  useEffect(() => {
    document.title = "Datenschutzerklärung — Paula Venc Private Nailartist Wien";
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
        <h1 className="mt-8 font-serif text-4xl text-foreground md:text-5xl">
          Datenschutzerklärung
        </h1>
        <div className="gold-divider my-8" />
        <div className="space-y-8 font-light leading-relaxed text-foreground/85">
          <p>
            Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten
            Ihre Daten daher ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, TKG
            2021).
          </p>

          <Section title="Verantwortliche">
            <p>Paula Venc</p>
            <p>Fichtegasse 7</p>
            <p>1010 Wien</p>
            <p>
              E-Mail:{" "}
              <a
                href="mailto:office@paulavenc.at"
                className="text-foreground transition hover:text-rose"
              >
                office@paulavenc.at
              </a>
            </p>
          </Section>

          <Section title="Kontakt mit uns">
            <p>
              Wenn Sie per Formular auf der Website oder per E-Mail Kontakt mit uns aufnehmen,
              werden Ihre angegebenen Daten zwecks Bearbeitung der Anfrage und für den Fall von
              Anschlussfragen gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung
              weiter.
            </p>
          </Section>

          <Section title="Terminbuchung über externe Anbieter">
            <p>
              Für Terminbuchungen und den Gutscheinkauf werden Sie auf externe Plattformen (derzeit
              Phorest) weitergeleitet. Dabei gelten die Datenschutzbestimmungen der jeweiligen
              Anbieter.
            </p>
          </Section>

          <Section title="Eingebettetes Phorest-Buchungsmenü">
            <p>
              Im Bereich &bdquo;Leistungen &amp; Preise&ldquo; können Sie das Buchungsmenü von
              Phorest (www.phorest.com) laden. Es wird erst eingebettet (iframe), wenn Sie auf
              &bdquo;Menü laden&ldquo; klicken. Dann stellt Ihr Browser eine Verbindung zu Phorest
              her; dabei werden insbesondere Ihre IP-Adresse sowie Browser- und Geräteinformationen
              übermittelt. Phorest und eingebundene Drittanbieter können Cookies setzen und Daten
              auch außerhalb der EU verarbeiten.
            </p>
            <p>
              Rechtsgrundlage ist Ihre Einwilligung durch den Klick (Art. 6 Abs. 1 lit. a DSGVO, §
              165 Abs. 3 TKG 2021). Es gelten die Datenschutzbestimmungen von Phorest.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              Unsere Website selbst setzt keine Cookies zu Analyse- oder Werbezwecken. Das
              Phorest-Menü kann nach dem Laden eigene Cookies setzen (siehe oben).
            </p>
          </Section>

          <Section title="Hosting und Server-Logfiles">
            <p>
              Unsere Website wird über Cloudflare (Cloudflare, Inc., 101 Townsend Street, San
              Francisco, CA 94107, USA) bereitgestellt. Beim Aufruf werden technisch erforderliche
              Daten wie IP-Adresse, Browsertyp, aufgerufene Seite und Uhrzeit verarbeitet, um die
              Website sicher auszuliefern (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO).
              Dabei können Daten auch in den USA verarbeitet werden; Cloudflare ist nach dem EU-US
              Data Privacy Framework zertifiziert.
            </p>
          </Section>

          <Section title="Bewertungen und Links zu Google">
            <p>
              Wir zeigen ausgewählte Bewertungen aus unserem Google-Unternehmensprofil mit Vornamen
              und Text (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Die Echtheit dieser
              Bewertungen wird nicht überprüft. Beim Aufruf unserer Website werden dafür keine Daten
              an Google übermittelt; erst wenn Sie den Link anklicken, gelten die
              Datenschutzbestimmungen von Google. Wenn Sie die Entfernung Ihrer Bewertung wünschen,
              schreiben Sie uns bitte.
            </p>
          </Section>

          <Section title="Ihre Rechte">
            <p>
              Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung,
              Einschränkung, Datenübertragbarkeit und Widerspruch zu.
            </p>
            <p>
              Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht
              verstößt, können Sie sich bei der österreichischen Datenschutzbehörde beschweren.
            </p>
          </Section>
        </div>
      </div>
    </main>
  );
}
