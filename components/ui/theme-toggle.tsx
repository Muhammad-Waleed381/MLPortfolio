"use client"

import { IconMoon, IconSun } from "@tabler/icons-react"
import { useTheme } from "next-themes"
import { useEffect, useState, type MouseEvent } from "react"

const DURATION = 650

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && resolvedTheme === "dark"

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark"
    const root = document.documentElement

    // Apply the class ourselves so the new snapshot is taken with the new theme;
    // next-themes then persists it and re-applies the same class.
    const apply = () => {
      root.classList.remove("light", "dark")
      root.classList.add(next)
      root.style.colorScheme = next
      setTheme(next)
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return apply()

    if (!document.startViewTransition) {
      // Fallback: a short colour crossfade.
      root.classList.add("theme-fade")
      apply()
      window.setTimeout(() => root.classList.remove("theme-fade"), 450)
      return
    }

    // Circular reveal growing out of the toggle.
    const rect = e.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    const transition = document.startViewTransition(apply)
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: DURATION,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      )
    })
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`flex h-8 w-8 items-center justify-center rounded-md text-soft transition-colors hover:bg-hover hover:text-ink ${className}`}
    >
      {mounted ? (
        <span key={isDark ? "sun" : "moon"} className="theme-icon">
          {isDark ? <IconSun size={17} stroke={1.75} /> : <IconMoon size={17} stroke={1.75} />}
        </span>
      ) : (
        <span className="h-[17px] w-[17px]" />
      )}
    </button>
  )
}
