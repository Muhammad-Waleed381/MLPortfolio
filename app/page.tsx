import { BentoProjects } from "@/components/sections/bento-projects"
import { Hero } from "@/components/sections/hero"
import { SkillTicker } from "@/components/sections/skill-ticker"
import { BlurFade } from "@/components/magicui/blur-fade"
import { Spotlight } from "@/components/ui/spotlight"
import { FloatingNav } from "@/components/ui/floating-navbar"
import { SparklesCore } from "@/components/ui/sparkles"
import { Proof } from "@/components/sections/proof"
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
  { name: "Contact", link: "#contact" },
];

const dockItems = [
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
    icon: <IconFileText />,
  },
  {
    title: "Location",
    href: "#",
    icon: <IconMapPin />,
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
          <SkillTicker />
        </BlurFade>

        <BlurFade inView delay={0.3}>
          <section className="pb-20">
            <Proof />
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
            <div className="flex items-start md:justify-end">
              <div className="flex w-full flex-wrap gap-3 md:hidden">
                {dockItems.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-2 border-2 border-black bg-white px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-black transition-colors hover:bg-black hover:text-white"
                  >
                    {item.icon}
                    {item.title}
                  </a>
                ))}
              </div>
              <div className="hidden md:block">
                <FloatingDock
                  items={dockItems}
                  desktopClassName="bg-white border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.12)]"
                  mobileClassName="bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
