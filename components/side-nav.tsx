import {
  IconBriefcase,
  IconFileText,
  IconHome,
  IconMail,
  IconStack2,
} from "@tabler/icons-react"
import { ThemeToggle } from "@/components/ui/theme-toggle"

const items = [
  { label: "Home", href: "#top", icon: IconHome },
  { label: "Projects", href: "#projects", icon: IconStack2 },
  { label: "Experience", href: "#experience", icon: IconBriefcase },
  { label: "Resume", href: "/Resume.pdf", icon: IconFileText },
  { label: "Contact", href: "#contact", icon: IconMail },
]

const mobileItems = items.filter((i) => i.label !== "Home")

export function SideNav() {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-40 flex-col justify-between border-r border-line px-4 py-7 lg:flex">
        <nav className="flex flex-col gap-1">
          {items.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex items-center justify-between rounded-md px-2.5 py-2.5 text-[15px] text-ink transition-colors hover:bg-hover"
            >
              {label}
              <Icon size={18} stroke={1.5} className="text-soft" />
            </a>
          ))}
        </nav>
        <ThemeToggle className="ml-1" />
      </aside>

      <header className="sticky top-0 z-20 border-b border-line bg-paper/80 pt-[env(safe-area-inset-top)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex h-12 max-w-[576px] items-center justify-between px-3 sm:px-0">
          <nav className="flex items-center">
            {mobileItems.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`rounded-md px-2 py-2 text-[14px] text-soft transition-colors hover:text-ink active:bg-hover ${
                  label === "Contact" ? "hidden min-[360px]:block" : ""
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle className="h-10 w-10" />
        </div>
      </header>
    </>
  )
}
