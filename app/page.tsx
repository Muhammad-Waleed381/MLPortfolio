import { IconBrandGithub, IconBrandLinkedin, IconFileText, IconMail } from "@tabler/icons-react"
import Link from "next/link"

import { PageShell } from "@/components/page-shell"
import { intro, pages, profile } from "@/lib/content"

const socials = [
  { label: "GitHub", href: profile.github, icon: IconBrandGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: IconBrandLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: IconMail },
  { label: "Resume", href: profile.resume, icon: IconFileText },
]

export default function Home() {
  return (
    <PageShell>
      <header className="reveal space-y-5">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatar}
            alt={profile.name}
            width={72}
            height={72}
            className="h-[72px] w-[72px] rounded-2xl object-cover ring-1 ring-line"
          />
          <div>
            <p className="text-[17px] font-medium">{profile.name}</p>
            <p className="text-[14px] text-soft">{profile.location}</p>
          </div>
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

      <nav className="reveal">
        <ul className="divide-y divide-line border-y border-line">
          {pages.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="group flex min-h-14 items-center justify-between gap-4 py-3 text-[16px]"
              >
                <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="font-medium">{p.label}</span>
                  <span className="text-[14px] text-soft">{p.hint}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  {p.thumbs && (
                    <span className="flex -space-x-2">
                      {p.thumbs.map((src) => (
                        <img
                          key={src}
                          src={src}
                          alt=""
                          width={28}
                          height={28}
                          className="h-7 w-7 rounded-md bg-white object-contain p-[3px] ring-2 ring-paper"
                        />
                      ))}
                    </span>
                  )}
                  <span className="text-soft transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageShell>
  )
}
