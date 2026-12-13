import type { Metadata } from "next";

import { PageShell, Section } from "@/components/page-shell";
import { experience, quote } from "@/lib/content";

export const metadata: Metadata = { title: "Work · Muhammad Waleed" };

export default function WorkPage() {
  return (
    <PageShell title="Work">
      <ul className="reveal space-y-8">
        {experience.map((e) => (
          <li key={e.org + e.role} className="flex gap-4">
            <img
              src={e.logo}
              alt=""
              width={40}
              height={40}
              className="mt-0.5 h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1 ring-1 ring-line"
            />
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="flex flex-col gap-0.5 text-[16px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span>
                  <span className="font-medium">{e.org}</span>{" "}
                  <span className="text-soft">· {e.role}</span>
                </span>
                <span className="shrink-0 font-mono text-[13px] text-soft">
                  {e.period}
                </span>
              </p>
              {e.summary && (
                <p className="text-[15.5px] leading-relaxed text-ink/80">
                  {e.summary}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>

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
    </PageShell>
  );
}
