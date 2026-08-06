import { BlurFade } from "@/components/magicui/blur-fade";
import { SparklesCore } from "@/components/ui/sparkles";
import { WobbleCard } from "@/components/ui/wobble-card";

const items = [
  {
    title: "Rabtah AI",
    description:
      "Conversational telephony Voice AI agent with built-in RAG — OpenAI Realtime, FastAPI, LiveKit, Twilio.",
    link: "https://rabtahai.com",
    linkLabel: "rabtahai.com",
  },
  {
    title: "OpenClaw Security Auditor",
    description:
      "Open-source security auditor for agentic workflows — shell-based audits + LLM remediation reports.",
    link: "https://clawhub.ai/muhammad-waleed381/openclaw-security-auditor",
    badge: "2.3k+ users",
  },
  {
    title: "VibeVox",
    description: "Real-time audio inference with chunky visualizers.",
    link: "https://github.com/Muhammad-Waleed381/Vibe-Vox",
    linkLabel: "View on GitHub",
  },
];

export function BentoProjects() {
  return (
    <section className="mt-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {items.map((item, index) => (
          <BlurFade key={item.title} delay={index * 0.08} inView>
            <a
              href={item.link}
              target={item.link.startsWith("http") ? "_blank" : undefined}
              rel={item.link.startsWith("http") ? "noreferrer" : undefined}
              className="block h-full"
            >
              <WobbleCard containerClassName="h-full">
                <div className="relative h-full space-y-4">
                  <div className="absolute inset-0">
                    <SparklesCore
                      className="h-full w-full"
                      background="transparent"
                      particleColor="#000000"
                      particleDensity={60}
                      speed={1.6}
                    />
                  </div>
                  <div className="relative z-10 space-y-4">
                    <h3 className="font-display text-2xl font-semibold text-black">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-black/60">
                      {item.description}
                    </p>
                    {item.badge && (
                      <span className="inline-block border-2 border-black bg-black px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-white shadow-[4px_4px_0_rgba(0,0,0,0.25)]">
                        {item.badge}
                      </span>
                    )}
                    {item.linkLabel && (
                      <span className="group/visit inline-flex items-center gap-2 border-2 border-black bg-white px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-black transition-colors group-hover:bg-black group-hover:text-white">
                        {item.linkLabel}
                        <span className="transition-transform group-hover/visit:translate-x-0.5">→</span>
                      </span>
                    )}
                  </div>
                </div>
              </WobbleCard>
            </a>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
