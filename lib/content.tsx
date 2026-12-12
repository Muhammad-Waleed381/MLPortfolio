import type { ReactNode } from "react"

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link">
      {children}
    </a>
  )
}

export const profile = {
  name: "Muhammad Waleed",
  avatar: "/me.jpg",
  location: "Islamabad, Pakistan",
  email: "mwaleed.bscs23seecs@seecs.edu.pk",
  github: "https://github.com/Muhammad-Waleed381",
  githubUser: "Muhammad-Waleed381",
  linkedin: "https://www.linkedin.com/in/muhammad-waleed-a799581b5/",
  resume: "/Resume.pdf",
}

export const intro: ReactNode = (
  <>
    Product engineer at <L href="https://8x.social">8x</L>. I build AI products and own
    the calls that shape them: architecture, product design and when to change course.
  </>
)

export const story: ReactNode[] = [
  <>
    Studying Computer Science at <L href="https://seecs.nust.edu.pk">SEECS, NUST</L> in
    Islamabad.
  </>,
  <>
    At CSN Lab, I helped build and test a blockchain supply-chain tracker for research
    published in <em>Scientific Reports</em>.
  </>,
  <>
    At Ashtech Digital Solutions, I built real-time voice agents end to end, including the
    failure handling and evals that kept them up in production.
  </>,
  <>
    Shipped the{" "}
    <L href="https://clawhub.ai/muhammad-waleed381/openclaw-security-auditor">
      OpenClaw Security Auditor
    </L>
    , an open-source scanner for agent setups that stays certified benign on VirusTotal.
  </>,
  <>
    Built <L href="https://opendictate.vercel.app/">OpenDictate</L> to run entirely on your
    machine with zero telemetry, and shipped it in 5 packaging formats from one CI matrix.
    It got a mention on the Linus Tech Tips forum.
  </>,
  <>Finished runner-up at 3 hackathons.</>,
  <>
    Now at <L href="https://8x.social">8x</L>: took an AI creative product from an empty repo
    to live users in a few weeks, and reworked how our AI interviewer paces conversations
    and follows up.
  </>,
]

export type Project = { name: string; href?: string; description: string; meta?: string }

export const projects: Project[] = [
  {
    name: "OpenClaw Security Auditor",
    href: "https://clawhub.ai/muhammad-waleed381/openclaw-security-auditor",
    description:
      "Audits the local config of agent setups with shell tools, then has an LLM write the remediation report.",
    meta: "3k+ users",
  },
  {
    name: "OpenDictate",
    href: "https://opendictate.vercel.app/",
    description:
      "Dictation in Tauri and Rust. Int8 Parakeet at ~57× realtime on CPU, with streaming captions and a custom hotword dictionary.",
    meta: "100+ downloads",
  },
  {
    name: "Rabtah AI",
    href: "https://rabtahai.com",
    description:
      "A voice AI agent for phone calls, with RAG built in. OpenAI Realtime, FastAPI, LiveKit, Twilio.",
  },
]

export const experience = [
  {
    role: "Product Engineer",
    org: "8x",
    period: "Sep 2026 – present",
  },
  {
    role: "AI Engineer",
    org: "Ashtech Digital Solutions",
    period: "Feb 2026 – Jul 2026",
  },
  {
    role: "Blockchain Developer",
    org: "CSN Lab, SEECS NUST",
    period: "Jun 2025 – Sep 2025",
  },
  {
    role: "BS Computer Science",
    org: "SEECS, NUST",
    period: "2023 – present",
  },
]

export const quote = {
  text: "Waleed contributed to the frontend and backend of our flagship AI products — including AI-powered calling and automation. He demonstrated technical competence, ownership, and delivered quality results within deadlines.",
  name: "Soban Farooq",
  title: "CEO, Ashtech Digital Solutions",
  avatar: "/soban-farooq.jpg",
}
