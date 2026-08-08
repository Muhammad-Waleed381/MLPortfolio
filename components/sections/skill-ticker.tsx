const skills = [
  "Python",
  "TypeScript",
  "React",
  "PyTorch",
  "FastAPI",
  "LiveKit",
  "Twilio",
  "OpenAI Realtime",
  "RAG",
  "LLM Agents",
  "Bash",
  "jq",
];

function Row({ ariaHidden }: { ariaHidden: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center"
    >
      {skills.map((skill) => (
        <span
          key={skill}
          className="mx-3 flex items-center gap-3 whitespace-nowrap border-2 border-ink px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-ink"
        >
          {skill}
          <span className="text-soft">·</span>
        </span>
      ))}
    </div>
  );
}

export function SkillTicker() {
  return (
    <section className="border-2 border-ink bg-paper shadow-[8px_8px_0_rgba(0,0,0,0.15)] dark:shadow-[8px_8px_0_rgba(255,255,255,0.15)]">
      <div className="group overflow-hidden py-4">
        <div className="animate-marquee flex group-hover:[animation-play-state:paused]">
          <Row ariaHidden={false} />
          <Row ariaHidden={true} />
        </div>
      </div>
    </section>
  );
}
