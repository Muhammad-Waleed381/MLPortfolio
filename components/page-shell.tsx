import Link from "next/link"
import type { ReactNode } from "react"

/** The 576px column every page sits in. Subpages pass a title and get a back link. */
export function PageShell({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <main>
      <div
        data-clear
        className="mx-auto flex max-w-[576px] flex-col gap-12 px-5 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-[calc(4rem+env(safe-area-inset-top))] sm:gap-14 sm:px-0 sm:pt-24 lg:pt-28"
      >
        {title && (
          <header className="reveal space-y-5">
            <p>
              <Link
                href="/"
                className="-ml-2 inline-flex h-11 items-center rounded-md px-2 text-[14px] text-soft transition-colors hover:text-ink sm:h-8"
              >
                ← Back
              </Link>
            </p>
            <h1 className="text-[clamp(28px,7vw,36px)] font-semibold leading-tight tracking-[-0.02em]">
              {title}
            </h1>
          </header>
        )}
        {children}
      </div>
    </main>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="reveal">
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.08em] text-soft">{title}</h2>
      {children}
    </section>
  )
}
