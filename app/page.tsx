const modules = [
  {
    title: "Hero ad alto impatto",
    description:
      "Titoli oversize, sottotitoli chiari e CTA doppie per far partire subito la conversione.",
  },
  {
    title: "Sezioni modulari",
    description:
      "Blocchi ripetibili per vantaggi, proof, pricing e FAQ senza perdere coerenza visiva.",
  },
  {
    title: "Visual dinamici",
    description:
      "Gradienti, card sovrapposte e ritmo visivo per guidare lo sguardo senza rumore.",
  },
];

const steps = [
  {
    step: "01",
    title: "Definisci il focus",
    description:
      "Una proposta unica, un titolo forte, un solo obiettivo. Il resto e supporto.",
  },
  {
    step: "02",
    title: "Costruisci il ritmo",
    description:
      "Alterna sezioni dense e aria bianca, usa contrasti e blocchi puliti.",
  },
  {
    step: "03",
    title: "Chiudi con energia",
    description:
      "Un finale con CTA chiara, elementi di fiducia e una promessa semplice.",
  },
];

const highlights = [
  "Palette decisa e riconoscibile",
  "Tipografia editoriale",
  "Layout responsive e modulare",
  "Animazioni leggere e mirate",
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,120,80,0.32),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(29,78,216,0.2),transparent_50%)]" />
      <div className="floaty absolute -top-20 right-[-120px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(255,92,53,0.35),transparent_65%)] blur-3xl" />
      <div className="glow absolute bottom-[-160px] left-[-160px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.25),transparent_70%)] blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 pb-24 pt-10">
        <header className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,#ff5c35,#ffd166,#1d4ed8,#ff5c35)] shadow-[0_10px_30px_rgba(255,92,53,0.35)]" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-muted">
                Webcraft
              </span>
              <span className="text-xs text-muted">Landing Lab</span>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-muted md:flex">
            <a className="transition-colors hover:text-foreground" href="#moduli">
              Moduli
            </a>
            <a className="transition-colors hover:text-foreground" href="#processo">
              Processo
            </a>
            <a className="transition-colors hover:text-foreground" href="#cta">
              Contatto
            </a>
          </nav>
          <button className="rounded-full border border-border bg-surface/70 px-5 py-2 text-sm font-semibold text-foreground shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md">
            Avvia un concept
          </button>
        </header>

        <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-6">
            <span className="fade-up inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted backdrop-blur">
              Template landing
            </span>
            <h1
              className="fade-up text-4xl font-semibold leading-tight md:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              Landing page moderne, pulite e ad alto impatto visivo.
            </h1>
            <p
              className="fade-up max-w-xl text-lg text-muted"
              style={{ animationDelay: "140ms" }}
            >
              Usa questa base per progettare pagine che convertono: layout
              modulare, tipografia forte e un ritmo grafico che guida lo sguardo.
            </p>
            <div
              className="fade-up flex flex-wrap gap-3"
              style={{ animationDelay: "200ms" }}
            >
              <button className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:-translate-y-0.5">
                Crea la tua landing
              </button>
              <button className="rounded-full border border-border bg-surface/70 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition hover:-translate-y-0.5">
                Scopri i moduli
              </button>
            </div>
            <div
              className="fade-up flex flex-wrap gap-6 text-sm text-muted"
              style={{ animationDelay: "260ms" }}
            >
              <div>
                <span className="text-lg font-semibold text-foreground">12</span>
                <span className="ml-2">blocchi pronti</span>
              </div>
              <div>
                <span className="text-lg font-semibold text-foreground">3</span>
                <span className="ml-2">palette guida</span>
              </div>
              <div>
                <span className="text-lg font-semibold text-foreground">1</span>
                <span className="ml-2">obiettivo chiaro</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-accent/30 via-accent-2/20 to-transparent blur-2xl" />
            <div className="relative flex flex-col gap-6 rounded-[32px] border border-border bg-surface/80 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.15)] backdrop-blur">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-muted">
                  Moduli consigliati
                </p>
                <span className="rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background">
                  v1.0
                </span>
              </div>
              <div className="grid gap-4">
                <div className="rounded-2xl border border-border bg-white/80 p-4 shadow-sm">
                  <p className="text-sm font-semibold text-foreground">
                    Hero con gradienti dinamici
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Titolo, sottotitolo e CTA in focus, senza distrazioni.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-white/80 p-4 shadow-sm">
                  <p className="text-sm font-semibold text-foreground">
                    Proof sociale e numeri
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Badge, metriche e loghi per costruire fiducia.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-white/80 p-4 shadow-sm">
                  <p className="text-sm font-semibold text-foreground">
                    CTA finale potente
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Un blocco finale con contrasto forte e invito chiaro.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-muted">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-background px-3 py-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="moduli"
          className="grid gap-6 md:grid-cols-3"
        >
          {modules.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-border bg-surface/80 p-6 shadow-sm backdrop-blur"
            >
              <h2 className="text-lg font-semibold text-foreground">
                {item.title}
              </h2>
              <p className="mt-3 text-sm text-muted">{item.description}</p>
            </article>
          ))}
        </section>

        <section
          id="processo"
          className="grid gap-8 rounded-[36px] border border-border bg-foreground p-10 text-background shadow-[0_30px_80px_rgba(15,23,42,0.25)] md:grid-cols-3"
        >
          {steps.map((item) => (
            <div key={item.step} className="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-background/70">
                {item.step}
              </span>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm text-background/75">{item.description}</p>
            </div>
          ))}
        </section>

        <section
          id="cta"
          className="flex flex-col items-start gap-6 rounded-[32px] border border-border bg-surface/80 p-10 shadow-sm"
        >
          <h2 className="text-3xl font-semibold">
            Pronto a dare forma alla tua prossima landing?
          </h2>
          <p className="max-w-2xl text-base text-muted">
            Questo template e solo il punto di partenza. Personalizza palette,
            tipografia e moduli, poi spingi sul messaggio che vuoi far ricordare.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:-translate-y-0.5">
              Duplica e inizia
            </button>
            <button className="rounded-full border border-border bg-white/70 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition hover:-translate-y-0.5">
              Leggi il prompt AI
            </button>
          </div>
        </section>

        <footer className="flex flex-col gap-2 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <span>Webcraft Template 2026</span>
          <span>Base per landing page moderne e d'impatto.</span>
        </footer>
      </div>
    </div>
  );
}
