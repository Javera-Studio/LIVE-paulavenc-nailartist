const GIFT_CARD_URL = "https://gift-cards.phorest.com/salons/paulavenc";

export default function GiftCards() {
  return (
    <section id="gutscheine" className="bg-background px-6 py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-border/70 bg-card px-8 py-14 text-center shadow-soft md:px-16">
        <p className="text-xs uppercase tracking-[0.35em] text-rose">Gutscheine</p>
        <h2 className="mt-4 font-serif text-3xl text-foreground md:text-4xl">
          Schenke eine Auszeit
        </h2>
        <div className="mx-auto gold-divider my-8" />
        <p className="mx-auto max-w-xl text-balance text-sm font-light leading-relaxed text-muted-foreground">
          Ob zum Geburtstag, zu Weihnachten oder einfach so: Mit einem Gutschein schenkst du
          gepflegte, natürliche Nägel und Zeit ganz für sich.
        </p>
        <a
          href={GIFT_CARD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-full border border-foreground px-10 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition hover:bg-foreground hover:text-background"
        >
          Gutschein kaufen
        </a>
        <p className="mt-4 text-xs font-light text-muted-foreground">
          Der Kauf erfolgt über Phorest.
        </p>
      </div>
    </section>
  );
}
