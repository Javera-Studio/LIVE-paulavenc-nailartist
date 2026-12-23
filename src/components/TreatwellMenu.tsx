import * as React from "react";
import { Link } from "react-router-dom";

// Entspricht dem offiziellen Treatwell-Widget (widget-button.js): das Skript erzeugt lediglich einen
// iframe auf data-widget-url. Wir rendern ihn selbst und erst nach Klick (Zwei-Klick-Lösung), weil
// Treatwell und dessen Drittanbieter beim Laden Cookies setzen und Daten erhalten.
const MENU_URL =
  "https://buchung.treatwell.at/ort/506179/menue/?utm_source=widget&utm_medium=partners&utm_campaign=website_embed";

const linkClass = "underline underline-offset-4 hover:text-rose";

export default function TreatwellMenu({ bookingUrl }: { bookingUrl: string }) {
  const [loaded, setLoaded] = React.useState(false);

  return (
    <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-background p-2 shadow-soft sm:p-4">
      {loaded ? (
        <iframe
          src={MENU_URL}
          title="Leistungen und Preise – Treatwell-Buchungsmenü"
          referrerPolicy="strict-origin-when-cross-origin"
          className="block h-[640px] w-full rounded-xl border-0 md:h-[900px]"
        />
      ) : (
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl bg-nude px-6 py-10 text-center">
          <p className="font-serif text-2xl text-foreground">
            Leistungen &amp; Preise bei Treatwell
          </p>
          <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-muted-foreground">
            Mit dem Laden des Menüs werden Daten wie deine IP-Adresse an Treatwell übermittelt.
            Treatwell und eingebundene Drittanbieter (z. B. für Analyse und Werbung) können Cookies
            setzen, auch in Ländern außerhalb der EU.
          </p>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="mt-8 rounded-full bg-foreground px-8 py-4 text-xs uppercase tracking-[0.25em] text-background transition hover:bg-foreground/85"
          >
            Menü laden
          </button>
        </div>
      )}
      <p className="px-3 pb-3 pt-4 text-center text-xs font-light leading-relaxed text-muted-foreground">
        Mehr dazu in der{" "}
        <Link to="/datenschutz" className={linkClass}>
          Datenschutzerklärung
        </Link>
        .{" "}
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Menü bei Treatwell öffnen
        </a>
      </p>
    </div>
  );
}
