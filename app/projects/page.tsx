import type { Metadata } from "next";

import { Contributions } from "@/components/contributions";
import { PageShell, Section } from "@/components/page-shell";
import { profile, projects } from "@/lib/content";

export const metadata: Metadata = { title: "Projects · Muhammad Waleed" };

export default function ProjectsPage() {
  return (
    <PageShell title="Projects">
      <ul className="reveal grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {projects.map((p, i) => (
          <li key={p.name} className={i === 0 ? "sm:col-span-2" : undefined}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group block overflow-hidden rounded-lg ring-1 ring-line"
            >
              <img
                src={p.image}
                alt={`${p.name} screenshot`}
                width={1200}
                height={675}
                loading={i === 0 ? "eager" : "lazy"}
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>
            <div className="mt-3 space-y-1">
              <p className="flex items-baseline justify-between gap-3 text-[16px]">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link font-medium"
                >
                  {p.name}
                </a>
                {p.meta && (
                  <span className="shrink-0 font-mono text-[12.5px] text-soft">
                    {p.meta}
                  </span>
                )}
              </p>
              <p className="text-[15px] leading-relaxed text-ink/80">
                {p.description}
              </p>
              <p className="font-mono text-[12px] text-soft">{p.stack}</p>
            </div>
          </li>
        ))}
      </ul>

      <Section title="GitHub">
        <Contributions user={profile.githubUser} />
      </Section>
    </PageShell>
  );
}
