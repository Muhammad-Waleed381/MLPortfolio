import type { Metadata } from "next"

import { Contributions } from "@/components/contributions"
import { PageShell, Section } from "@/components/page-shell"
import { profile, projects } from "@/lib/content"

export const metadata: Metadata = { title: "Projects · Muhammad Waleed" }

export default function ProjectsPage() {
  return (
    <PageShell title="Projects">
      <ul className="reveal space-y-8">
        {projects.map((p) => (
          <li key={p.name} className="space-y-1.5">
            <p className="flex items-baseline justify-between gap-4 text-[16px]">
              {p.href ? (
                <a href={p.href} target="_blank" rel="noreferrer" className="link font-medium">
                  {p.name}
                </a>
              ) : (
                <span className="font-medium">{p.name}</span>
              )}
              {p.meta && (
                <span className="shrink-0 font-mono text-[13px] text-soft">{p.meta}</span>
              )}
            </p>
            <p className="text-[15.5px] leading-relaxed text-ink/80">{p.description}</p>
            <p className="font-mono text-[12.5px] text-soft">{p.stack}</p>
          </li>
        ))}
      </ul>

      <Section title="GitHub">
        <Contributions user={profile.githubUser} />
      </Section>
    </PageShell>
  )
}
