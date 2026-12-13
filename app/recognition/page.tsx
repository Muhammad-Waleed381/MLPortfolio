import type { Metadata } from "next"

import { PageShell } from "@/components/page-shell"
import { recognition } from "@/lib/content"

export const metadata: Metadata = { title: "Recognition · Muhammad Waleed" }

export default function RecognitionPage() {
  return (
    <PageShell title="Recognition">
      <ul className="reveal space-y-6">
        {recognition.map((r, i) => (
          <li key={i} className="space-y-1">
            <p className="text-[16px] font-medium">{r.text}</p>
            {r.detail && <p className="text-[15px] leading-relaxed text-soft">{r.detail}</p>}
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
