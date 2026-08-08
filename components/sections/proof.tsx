const stats = [
  { value: "3k+", label: "USERS ON CLAWHUB · OPENCLAW" },
  { value: "3", label: "RUNNER-UP FINISHES · HACKATHONS" },
];

const quote = {
  text: "Waleed contributed to the frontend and backend of our flagship AI products — including AI-powered calling and automation. He demonstrated technical competence, ownership, and delivered quality results within deadlines.",
  attribution: "Soban Farooq, CEO — Ashtech Digital Solutions",
  avatar: "/soban-farooq.jpg",
};

export function Proof() {
  return (
    <section className="border-2 border-ink bg-paper shadow-[8px_8px_0_rgba(0,0,0,0.15)] dark:shadow-[8px_8px_0_rgba(255,255,255,0.15)]">
      <div className="px-6 py-14 md:px-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-soft">
          Proof of Shipping
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-ink">
          Built. Shipped. Used.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-px border-2 border-ink bg-ink sm:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-paper px-6 py-10">
              <p className="font-display text-6xl font-semibold text-ink">
                {stat.value}
              </p>
              <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-soft">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <figure className="mx-auto mt-14 max-w-2xl text-center">
          <blockquote className="font-display text-2xl italic leading-snug text-ink">
            &ldquo;{quote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-6 flex items-center justify-center gap-3">
            <img
              src={quote.avatar}
              alt="Soban Farooq"
              className="h-12 w-12 border-2 border-ink object-cover"
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-soft">
              — {quote.attribution}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
