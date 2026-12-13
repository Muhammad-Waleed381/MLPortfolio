import type { Metadata, Viewport } from "next"
import { ReactLenis } from "lenis/react"
import { ThemeProvider } from "next-themes"
import { Geist, Geist_Mono } from "next/font/google"

import { AsciiBackground } from "@/components/ascii-background"
import { ThemeToggle } from "@/components/ui/theme-toggle"

import "lenis/dist/lenis.css"
import "./globals.css"

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Muhammad Waleed",
  description: "Product engineer at 8x. I build LLM systems and voice AI.",
  icons: { icon: "/favicon.ico" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} font-sans antialiased`}>
        <ReactLenis root options={{ lerp: 0.09, anchors: { offset: -64 } }} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AsciiBackground />
          <ThemeToggle className="fixed right-3 top-[calc(0.75rem+env(safe-area-inset-top))] z-20 h-11 w-11 bg-paper/70 backdrop-blur-sm sm:right-5 sm:top-5 sm:h-9 sm:w-9" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
