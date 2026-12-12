import { IconBrandGithub, IconBrandLinkedin, IconFileText, IconMail } from "@tabler/icons-react"
import type { ReactNode } from "react"

import { AsciiBackground } from "@/components/ascii-background"
import { Contributions } from "@/components/contributions"
import { SideNav } from "@/components/side-nav"
import { experience, intro, profile, projects, quote, story } from "@/lib/content"

const socials = [
  { label: "GitHub", href: profile.github, icon: IconBrandGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: IconBrandLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: IconMail },
  { label: "Resume", href: profile.resume, icon: IconFileText },
]

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="reveal scroll-mt-16">
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.08em] text-soft">{title}</h2>
      {children}
    </section>
  )
}

export default function Home() {
  return (
    <>
      <AsciiBackground />
      <SideNav />
      <main id="top" className="lg:pl-40">
        <div
          data-clear
          className="mx-auto flex max-w-[576px] flex-col gap-14 px-5 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-8 sm:gap-16 sm:px-0 sm:pt-12 lg:pt-28"
        >
          <header className="reveal space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={profile.avatar}
                alt={profile.name}
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover grayscale transition duration-300 hover:grayscale-0"
              />
              <p className="text-[15px] text-soft">{profile.name}</p>
            </div>
            <h1 className="text-balance text-[clamp(28px,8.6vw,44px)] font-semibold leading-[1.15] tracking-[-0.025em]">
              I build <span className="text-accent">LLM systems</span> and{" "}
              <span className="text-accent">voice AI</span>.
            </h1>
            <p className="text-[16px] leading-relaxed text-ink/85 sm:text-[17px]">{intro}</p>
            <div className="-ml-2.5 flex items-center gap-1 sm:-ml-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex h-11 w-11 items-center justify-center rounded-md text-soft transition-colors hover:bg-hover hover:text-ink sm:h-9 sm:w-9"
                >
                  <Icon size={20} stroke={1.6} />
                </a>
              ))}
            </div>
          </header>

          <ul className="reveal -mt-6 list-disc space-y-2.5 pl-5 text-[15.5px] leading-relaxed marker:text-soft">
            {story.map((line, i) => (
              <li key={i} className="pl-1">
                {line}
              </li>
            ))}
          </ul>

          <Section id="projects" title="Projects">
            <ul className="divide-y divide-line">
              {projects.map((p) => (
                <li key={p.name} className="py-3 text-[15.5px] leading-relaxed">
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="link font-medium">
                      {p.name}
                    </a>
                  ) : (
                    <span className="font-medium">{p.name}</span>
                  )}
                  {p.meta && (
                    <span className="ml-2 inline-block whitespace-nowrap rounded-full border border-line px-2 py-0.5 align-[2px] font-mono text-[11px] text-soft">
                      {p.meta}
                    </span>
                  )}
                  <p className="mt-0.5 text-[15px] text-soft">{p.description}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="experience" title="Experience">
            <ul>
              {experience.map((e) => (
                <li
                  key={e.role + e.org}
                  className="flex flex-col gap-0.5 py-2.5 text-[15.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <span>
                    {e.role} <span className="text-soft">· {e.org}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[13px] text-soft">{e.period}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Kind words">
            <figure className="border-l-2 border-accent/60 pl-5">
              <blockquote className="text-[15.5px] leading-relaxed text-ink/85">
                &ldquo;{quote.text}&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 text-sm">
                <img
                  src={quote.avatar}
                  alt={quote.name}
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span>
                  {quote.name} <span className="text-soft">· {quote.title}</span>
                </span>
              </figcaption>
            </figure>
          </Section>

          <Section title="GitHub">
            <Contributions user={profile.githubUser} />
          </Section>

          <footer id="contact" className="reveal scroll-mt-16 space-y-3 border-t border-line pt-8">
            <p className="text-[15.5px]">
              <a href={`mailto:${profile.email}`} className="link">
                Email me
              </a>{" "}
              or grab my{" "}
              <a href={profile.resume} className="link">
                resume
              </a>
              .
            </p>
            <p className="text-sm text-soft">Based in {profile.location}</p>
          </footer>
        </div>
      </main>
    </>
  )
}
