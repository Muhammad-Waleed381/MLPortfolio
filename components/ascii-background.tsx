"use client"

import { useEffect, useRef } from "react"

// Full-page ASCII field behind the column. It quiets itself right behind the text (text-shaped clear map),
// answers the cursor, pauses off screen and holds a still frame under reduced motion (handled by the kit).
export function AsciiBackground() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let destroyed = false
    let handle: { destroy: () => void } | null = null

    let rects: DOMRect[] = []
    let dirty = true
    const range = document.createRange()
    const read = () => {
      if (!dirty) return rects
      dirty = false
      const nodes = document.querySelectorAll<HTMLElement>("[data-clear] :is(h1, h2, p, li, blockquote, figcaption, svg, img)")
      rects = [...nodes].flatMap((n) => {
        if (n.tagName === "svg" || n.tagName === "IMG") return [n.getBoundingClientRect()]
        range.selectNodeContents(n)
        return [...range.getClientRects()]
      })
      return rects
    }
    const mark = () => {
      dirty = true
    }
    addEventListener("scroll", mark, { passive: true, capture: true })
    const ro = new ResizeObserver(mark)
    ro.observe(document.body)
    // Client-side page changes swap the text without a resize or scroll.
    const mo = new MutationObserver(mark)
    mo.observe(document.body, { childList: true, subtree: true })
    document.fonts?.addEventListener?.("loadingdone", mark)

    import("asciify-engine/kit").then(({ background, drift }) => {
      if (destroyed) return
      handle = background(el, {
        preset: drift,
        palette: { light: "#8d93c9", dark: "#5c62a8" },
        opacity: 0.55,
        cellSize: 12,
        speed: 0.6,
        clear: read,
        clearPadding: 6,
        clearSoftness: 26,
        clearStrength: 0.92,
      })
    })

    return () => {
      destroyed = true
      handle?.destroy()
      removeEventListener("scroll", mark, { capture: true })
      ro.disconnect()
      mo.disconnect()
      document.fonts?.removeEventListener?.("loadingdone", mark)
    }
  }, [])

  return <div ref={host} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />
}
