"use client"

import { motion } from "motion/react"

import { BlurFade } from "@/components/magicui/blur-fade"
import { Button } from "@/components/ui/button"
import { Highlight } from "@/components/ui/hero-highlight"
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react"

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Muhammad-Waleed381",
    icon: <IconBrandGithub />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-waleed-a799581b5/",
    icon: <IconBrandLinkedin />,
  },
  {
    label: "Email",
    href: "mailto:mwaleed.bscs23seecs@seecs.edu.pk",
    icon: <IconMail />,
  },
]

export function Hero() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 px-6 pt-16 md:pt-24 lg:flex-row lg:items-center lg:gap-12">
        <BlurFade inView className="flex-1 space-y-8">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-soft">
            Muhammad Waleed
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl md:text-7xl">
            Full Stack{" "}
            <Highlight>AI Engineer</Highlight>
          </h1>
          <p className="max-w-md font-mono text-xs uppercase tracking-[0.3em] text-soft">
            Building intelligent systems from the metal up to the model.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <a href="#projects">View Projects</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/Resume.pdf" download>
                Download Resume
              </a>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-soft transition-colors hover:text-ink"
              >
                {social.icon}
                {social.label}
              </a>
            ))}
          </div>
        </BlurFade>

        <BlurFade inView delay={0.15} className="flex-1">
          <motion.div
            initial={{ rotate: 3, y: 0 }}
            whileHover={{ rotate: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative mx-auto max-w-sm"
          >
            <div className="border-2 border-ink bg-paper p-3 shadow-[10px_10px_0_#000] dark:shadow-[10px_10px_0_rgba(255,255,255,0.15)]">
              <img
                src="/me.jpg"
                alt="Muhammad Waleed"
                className="h-auto w-full border border-line object-cover"
              />
              <p className="pt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-soft">
                Muhammad Waleed — Islamabad, PK
              </p>
            </div>
            <div className="absolute -bottom-6 -left-6 -rotate-6 border-2 border-ink bg-ink px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-paper shadow-[6px_6px_0_#000] dark:shadow-[6px_6px_0_rgba(255,255,255,0.15)]">
              Open to AI work
            </div>
          </motion.div>
        </BlurFade>
      </div>
  )
}
