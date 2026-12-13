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
  avatar: "/me-square.jpg",
  location: "Islamabad, Pakistan",
  email: "mwaleed.bscs23seecs@seecs.edu.pk",
  github: "https://github.com/Muhammad-Waleed381",
  githubUser: "Muhammad-Waleed381",
  linkedin: "https://www.linkedin.com/in/muhammad-waleed-a799581b5/",
  resume: "/Resume.pdf",
}

export const intro: ReactNode = (
  <>
    Product engineer at <L href="https://8x.social">8x</L>, where I took an AI product from an
    empty repo to live users in a few weeks. Studying CS at{" "}
    <L href="https://seecs.nust.edu.pk">NUST</L>.
  </>
)

/** The index on the home page. Each hint names what's inside so the page earns the click. */
export const pages: { href: string; label: string; hint: string; thumbs?: string[] }[] = [
  { href: "/projects", label: "Projects", hint: "OpenClaw, OpenDictate, Rabtah AI" },
  { href: "/recognition", label: "Recognition", hint: "LTT forum, Scientific Reports" },
  {
    href: "/work",
    label: "Work",
    hint: "8x, Ashtech, CSN Lab",
    thumbs: ["/logos/8x.png", "/logos/ashtech.png", "/logos/nust.png"],
  },
]

export type Project = {
  name: string
  image: string
  href?: string
  meta?: string
  description: string
  stack: string
}

export const projects: Project[] = [
  {
    name: "OpenClaw Security Auditor",
    image: "/projects/openclaw.jpg",
    href: "https://clawhub.ai/muhammad-waleed381/openclaw-security-auditor",
    meta: "3k+ users",
    description:
      "Audits the local config of agent setups with shell tools, then has an LLM write the remediation report. Certified benign on VirusTotal.",
    stack: "Python · Shell · jq · LLMs",
  },
  {
    name: "OpenDictate",
    image: "/projects/opendictate.jpg",
    href: "https://opendictate.vercel.app/",
    meta: "100+ downloads",
    description:
      "Dictation that runs entirely on your machine with zero telemetry. Int8 Parakeet at ~57× realtime on CPU, streaming captions, and 5 packaging formats from one CI matrix.",
    stack: "Tauri · Rust · React · ONNX Runtime",
  },
  {
    name: "Rabtah AI",
    image: "/projects/rabtah.jpg",
    href: "https://rabtahai.com",
    description: "A voice AI agent for phone calls, with RAG built in.",
    stack: "OpenAI Realtime · FastAPI · LiveKit · Twilio",
  },
]

export const recognition: { text: ReactNode; detail?: string }[] = [
  {
    text: "Featured on the Linus Tech Tips forum",
    detail: "For OpenDictate, the on-device dictation app.",
  },
  {
    text: "Certified benign on VirusTotal",
    detail: "OpenClaw passes VirusTotal and native security scans.",
  },
  {
    text: (
      <>
        Published in <em>Scientific Reports</em>
      </>
    ),
    detail: "Blockchain supply-chain research I helped build and test at CSN Lab.",
  },
  { text: "Runner-up at 3 hackathons" },
]

export const experience: {
  org: string
  role: string
  period: string
  summary: string
  logo: string
}[] = [
  {
    org: "8x",
    logo: "/logos/8x.png",
    role: "Product Engineer",
    period: "Sep 2026 – now",
    summary:
      "Took an AI creative product from an empty repo to live users in a few weeks. On our AI research product, reworked how the interviewer paces conversations and built video response capture that feeds into the final reports.",
  },
  {
    org: "Ashtech Digital Solutions",
    logo: "/logos/ashtech.png",
    role: "AI Engineer",
    period: "Feb – Jul 2026",
    summary:
      "Built real-time voice agents end to end: speech-to-text, LLM dialogue with tool calls, retrieval and text-to-speech, plus the failure handling and evals that kept them up in production.",
  },
  {
    org: "CSN Lab, NUST",
    logo: "/logos/nust.png",
    role: "Blockchain Developer",
    period: "Jun – Sep 2025",
    summary:
      "Helped build and test a supply-chain tracker on Ethereum and IPFS for research published in Scientific Reports. My simulations cut simulated delivery delays by 20%.",
  },
  {
    org: "SEECS, NUST",
    logo: "/logos/nust.png",
    role: "BS Computer Science",
    period: "2023 – now",
    summary: "",
  },
]

export const quote = {
  text: "Waleed contributed to the frontend and backend of our flagship AI products — including AI-powered calling and automation. He demonstrated technical competence, ownership, and delivered quality results within deadlines.",
  name: "Soban Farooq",
  title: "CEO, Ashtech Digital Solutions",
  avatar: "/soban-farooq.jpg",
}
