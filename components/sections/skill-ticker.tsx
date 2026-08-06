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
          className="mx-3 flex items-center gap-3 whitespace-nowrap border-2 border-black px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-black"
        >
          {skill}
          <span className="text-black/40">·</span>
        </span>
      ))}
    </div>
  );
}

export function SkillTicker() {
  return (
    <section className="border-2 border-black bg-white shadow-[8px_8px_0_rgba(0,0,0,0.15)]">
      <div className="group overflow-hidden py-4">
        <div className="animate-marquee flex group-hover:[animation-play-state:paused]">
          <Row ariaHidden={false} />
          <Row ariaHidden={true} />
        </div>
      </div>
    </section>
  );
}
