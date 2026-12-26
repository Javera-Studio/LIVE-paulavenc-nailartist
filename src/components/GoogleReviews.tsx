import Stars from "./Stars";

const GOOGLE_PROFILE_URL = "https://maps.app.goo.gl/XVkftthNiNAYHBYJ7";

// Wortlaut unverändert aus Paulas Google-Unternehmensprofil (abgerufen am 26.12.2026), nur Vornamen.
const reviews = [
  {
    name: "Diana",
    text: "Paula ist unglaublich professionell, präzise und sorgfältig in ihrer Arbeit. Ich komme immer wieder gerne zu ihr, weil ich genau weiß, dass ich das bekomme, ist was ich mir wünsche. Ihre Liebe zum Detail ist unübertroffen! Ihr neues Studio hat eine sehr angenehme Atmosphäre, ist sauber und einladend, sodass ich mich jedes Mal willkommen fühle. Ich kann Paula nur weiter gut empfehlen!!",
  },
  {
    name: "Nicole",
    text: "Paula ist die Beste, höchst professionell, flexibel und ich bin jedesmal begeistert 6 von 5 Sternen",
  },
];

export default function GoogleReviews() {
  return (
    <div className="mt-16">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <figure
            key={review.name}
            className="flex flex-col rounded-2xl bg-background p-8 shadow-soft"
          >
            <Stars />
            <blockquote className="mt-5 flex-1 font-serif text-base italic leading-relaxed text-foreground/90">
              “{review.text}”
            </blockquote>
            <figcaption className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              — {review.name} · Google
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-xs font-light text-muted-foreground">
        Ausgewählte Bewertungen von Google. Ihre Echtheit wurde nicht überprüft.
      </p>
      <a
        href={GOOGLE_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block py-2 text-sm font-light text-foreground underline underline-offset-4 hover:text-rose"
      >
        Weitere Kundenbewertungen auf Google lesen
      </a>
    </div>
  );
}
