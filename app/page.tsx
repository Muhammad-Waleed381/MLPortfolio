import { BentoProjects } from "@/components/sections/bento-projects"
import { Hero } from "@/components/sections/hero"
import { SystemsShowcase } from "@/components/sections/systems-showcase"
import { TracingBeam } from "@/components/ui/tracing-beam"
import { TextReveal } from "@/components/magicui/text-reveal"
import { BlurFade } from "@/components/magicui/blur-fade"
import { Spotlight } from "@/components/ui/spotlight"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { SparklesCore } from "@/components/ui/sparkles"
import { Timeline } from "@/components/ui/timeline"
import { FloatingDock } from "@/components/ui/floating-dock"
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconMapPin,
  IconFileText,
} from "@tabler/icons-react"


const navItems = [
  { name: "Projects", link: "#projects" },
  { name: "Systems", link: "#systems" },
  { name: "Cases", link: "#cases" },
  { name: "Contact", link: "#contact" },
];

const timelineData = [
  {
    title: "Rabtah AI Pipeline",
    content: (
      <div className="space-y-3" key="rabta">
        <h4 className="font-display text-xl font-semibold text-black">
          Call audio → OpenAI Realtime → RAG retrieval → Natural voice reply
        </h4>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-black/60">
          Conversational telephony Voice AI built on LiveKit and Twilio.
        </p>
        <div className="flex flex-wrap gap-2">
          {["OpenAI Realtime", "FastAPI", "LiveKit", "Twilio", "RAG"].map(
            (tech) => (
              <span
                key={tech}
                className="inline-block border-2 border-black bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-black"
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>
    ),
  },
  {
    title: "OpenClaw Security Auditor",
    content: (
      <div className="space-y-3" key="openclaw">
        <h4 className="font-display text-xl font-semibold text-black">
          Config scan → Vulnerability detection → LLM remediation reports
        </h4>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-black/60">
          Open-source auditing for agentic workflows, adopted by 2.3k+ users.
        </p>
        <div className="flex flex-wrap gap-2">
          {["Python", "Shell", "jq", "LLM Integration"].map((tech) => (
            <span
              key={tech}
              className="inline-block border-2 border-black bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-black"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "VibeVox Streaming",
    content: (
      <div className="space-y-3" key="vibevox">
        <h4 className="font-display text-xl font-semibold text-black">
          Audio capture → Embeddings → Real-time inference
        </h4>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-black/60">
          Low-latency audio pipeline with continuous inference.
        </p>
        <div className="flex flex-wrap gap-2">
          {["Audio ML", "Real-time Inference", "Embeddings"].map((tech) => (
            <span
              key={tech}
              className="inline-block border-2 border-black bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-black"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <FloatingNav navItems={navItems} />
      <section className="relative overflow-hidden pb-40 md:pb-56">
        <div className="absolute inset-0">
          <SparklesCore
            className="h-full w-full"
            background="#ffffff"
            particleColor="#000000"
            particleDensity={70}
            speed={2}
          />
        </div>
        <Spotlight className="-top-40 left-0" fill="black" />
        <Hero />
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-20">
        <section id="projects">
          <BlurFade inView>
            <BentoProjects />
          </BlurFade>
        </section>

        <BlurFade inView delay={0.12}>
          <div id="systems">
            <SystemsShowcase />
          </div>
        </BlurFade>

        <BlurFade inView delay={0.2}>
          <section className="glass-card overflow-hidden">
            <TextReveal>
              Systems built with discipline, data, and intent. From architecture to
              deployment, each model is engineered for real-world performance.
            </TextReveal>
          </section>
        </BlurFade>

        <BlurFade inView delay={0.3}>
          <section id="cases" className="pb-20">
            <Timeline data={timelineData} />
          </section>
        </BlurFade>
      </div>

      <footer id="contact" className="border-t border-black/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-semibold text-black">
                Let&apos;s build the next intelligent system.
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-black/50">
                Based in Pakistan · Open to AI systems work
              </p>
            </div>
            <div className="flex items-center justify-start md:justify-end">
              <FloatingDock
                items={[
                  { title: "GitHub", href: "https://github.com/Muhammad-Waleed381", icon: <IconBrandGithub /> },
                  {
                    title: "LinkedIn",
                    href: "https://www.linkedin.com/in/muhammad-waleed-a799581b5/",
                    icon: <IconBrandLinkedin />,
                  },
                  {
                    title: "Email",
                    href: "mailto:mwaleed.bscs23seecs@seecs.edu.pk",
                    icon: <IconMail />,
                  },
                  {
                    title: "Resume",
                    href: "/Resume.pdf",
                    icon: <IconFileText className="text-neutral-500 dark:text-neutral-300" />,
                  },
                  {
                    title: "Location",
                    href: "#",
                    icon: <IconMapPin className="text-neutral-500 dark:text-neutral-300" />,
                  },
                ]}
                desktopClassName="bg-white border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.12)]"
                mobileClassName="bg-white"
              />
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
