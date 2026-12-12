type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }

async function getContributions(user: string) {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, {
      next: { revalidate: 60 * 60 * 12 },
    })
    if (!res.ok) return null
    const data = (await res.json()) as { total: { lastYear: number }; contributions: Day[] }
    return data
  } catch {
    return null
  }
}

const CELL = 10
const GAP = 3

export async function Contributions({ user }: { user: string }) {
  const data = await getContributions(user)
  if (!data) return null

  // Columns are weeks starting on Sunday; pad the first week so rows line up with weekdays.
  const days = data.contributions
  const offset = new Date(days[0].date + "T00:00:00Z").getUTCDay()
  const weeks = Math.ceil((days.length + offset) / 7)
  const width = weeks * (CELL + GAP) - GAP
  const height = 7 * (CELL + GAP) - GAP

  return (
    <figure className="space-y-3">
      {/* On narrow screens the year keeps a readable cell size and scrolls sideways, opening on the latest weeks (rtl wrapper). */}
      <div className="-mx-5 overflow-x-auto px-5 [direction:rtl] [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full min-w-[560px] [direction:ltr]"
        role="img"
        aria-label={`${data.total.lastYear} GitHub contributions in the last year`}
      >
        {days.map((d, i) => {
          const idx = i + offset
          return (
            <rect
              key={d.date}
              x={Math.floor(idx / 7) * (CELL + GAP)}
              y={(idx % 7) * (CELL + GAP)}
              width={CELL}
              height={CELL}
              rx={2}
              className={`cell-${d.level}`}
            >
              <title>{`${d.count} on ${d.date}`}</title>
            </rect>
          )
        })}
      </svg>
      </div>
      <figcaption className="text-sm text-soft">
        {data.total.lastYear.toLocaleString("en-US")} contributions in the last year
      </figcaption>
    </figure>
  )
}
