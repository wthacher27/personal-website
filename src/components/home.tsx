import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import availability from "@/assets/availability.png"
import planner from "@/assets/planner.png"
import workout from "@/assets/workout.png"
import posts from "@/data/slm-posts.json"
import { monthYear, type Cert } from "@/lib/credly"

const github = "https://github.com/wthacher27"

const gameUrl = "https://18-227-14-58.sslip.io/"

const featured = [
  {
    name: "Raspberry Pi wall planner",
    repo: "rpi_todo_projector",
    image: planner,
    alt: "The planner's Today view with a schedule on the left and a to-do list on the right",
    about: "A Raspberry Pi 5 projects a to-do list and calendar onto a wall, and a camera tracks your finger so you can tap it like a touchscreen. It syncs with Google Tasks and Calendar.",
    tech: ["Python", "FastAPI", "Raspberry Pi"],
  },
  {
    name: "Availability Tracker",
    repo: "avail-tracker-4-friends",
    live: "https://avail-tracker-4-friends.vercel.app",
    image: availability,
    alt: "A week table showing when each person in a group is free",
    about: "Everyone in a group marks the days they're free, so you can see when people can actually hang out.",
    tech: ["JavaScript", "Redis", "Vercel"],
  },
  {
    name: "Workout Tracker",
    repo: "548",
    image: workout,
    alt: "The workouts page with a form for a new workout above a table of past ones",
    about: "A semester project with a Spring Boot API, an Angular frontend and a MySQL database, all running in Docker.",
    tech: ["Java", "Angular", "MySQL", "Docker"],
  },
]

const more = [
  { name: "Overwatch stat tracker", repo: "ow", about: "Saves players' ranks and hero stats over time so you can see how they change." },
  { name: "Nerdle", repo: "Nerdle", about: "The Nerdle game in Java, where you guess an equation instead of a word." },
  { name: "NFL injuries", repo: "nflinjuries", about: "A Shiny app that maps NFL injuries by stadium. MetLife is definitely cursed." },
]

function Tech({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <Badge key={t} variant="secondary" className="h-6 text-sm">
          {t}
        </Badge>
      ))}
    </div>
  )
}

function CodeButton({ name, repo }: { name: string; repo: string }) {
  return (
    <Button asChild variant="outline" className="h-10 px-4">
      <a href={`${github}/${repo}`} aria-label={`Code for ${name}`}>Code</a>
    </Button>
  )
}

export function Home({ badges }: { badges: Cert[] }) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-8 pb-12 md:pt-12">
        <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-5xl">Hi, I'm Will</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          I'm a computer science senior at the University of South Carolina and a full-stack developer at Congaree
          Systems. Outside of work I like to tinker with Raspberry Pis and train small machine learning models.
        </p>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-[2fr_3fr] md:gap-12">
          <div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">Stock Market Guesser</h2>
            <p className="mt-3 mb-6 text-lg">
              Guess where the S&amp;P 500 will close on the next trading day, then see how you did against ten machine
              learning models.
            </p>
            <Button
              asChild
              className="h-12 bg-primary-foreground px-6 text-base text-white hover:bg-background focus-visible:ring-primary-foreground/50"
            >
              <a href={gameUrl}>Try my game</a>
            </Button>
          </div>
          <figure>
            <svg
              viewBox="-4 20 604 220"
              role="img"
              aria-label="Line chart of S&P 500 closes ending in a question mark for the next day"
              className="w-full fill-none stroke-current"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline
                strokeWidth="4"
                points="0,109 9,96 18,104 26,95 35,95 44,74 53,81 62,91 71,113 79,99 88,68 97,79 106,96 115,111 123,128 132,103 141,117 150,130 159,143 167,110 176,105 185,61 194,61 203,84 212,84 220,69 229,92 238,97 247,105 256,99 264,77 273,57 282,40 291,47 300,61 308,43 317,45 326,45 335,79 344,69 353,102 361,90 370,81 379,64 388,100 397,116 405,95 414,77 423,69 432,78 441,132 449,147 458,137 467,90 476,220 485,211 494,144 502,155 511,117 520,128"
              />
              <path d="M520 128L566 70M520 128L566 186" strokeWidth="3" strokeDasharray="3 8" />
              <circle cx="520" cy="128" r="7" className="fill-current stroke-none" />
              <text x="574" y="143" textAnchor="middle" className="fill-current stroke-none text-[44px] font-semibold">
                ?
              </text>
            </svg>
            <figcaption className="text-sm">S&amp;P 500 daily closes, August 20 to November 12, 2026</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">Projects</h2>

        <Card className="mt-6 text-base [--card-spacing:--spacing(6)]">
          <CardHeader>
            <CardTitle className="font-sans text-xl font-semibold">
              <h3>SLM-Linked</h3>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="max-w-3xl">
              A small language model that writes LinkedIn posts from a prompt. I trained it from scratch, including the
              tokenizer. It has 13 million parameters, so some posts sound exactly like LinkedIn and some fall apart.
            </p>
            <Tech items={["Python", "PyTorch", "Hugging Face"]} />
            <CodeButton name="SLM-Linked" repo="SLM-Linked" />
            <h4 className="pt-2 font-semibold">Posts it wrote, unedited</h4>
            <ul className="grid gap-4 md:grid-cols-2">
              {posts.map((p) => (
                <li key={p.prompt} className="rounded-lg bg-background p-4">
                  <p className="text-sm text-muted-foreground">Prompt: {p.prompt}</p>
                  <blockquote className="mt-2 break-words whitespace-pre-line">{p.post}</blockquote>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <li key={p.repo}>
              <Card className="h-full pt-0 text-base [--card-spacing:--spacing(5)]">
                <img src={p.image.src} width={p.image.width} height={p.image.height} alt={p.alt} loading="lazy" className="h-auto w-full" />
                <CardHeader>
                  <CardTitle className="font-sans text-lg font-semibold">
                    <h3>{p.name}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex grow flex-col gap-4">
                  <p className="grow">{p.about}</p>
                  <Tech items={p.tech} />
                  <div className="flex gap-2">
                    {p.live && (
                      <Button asChild className="h-10 px-4">
                        <a href={p.live} aria-label={`Open ${p.name}`}>Open it</a>
                      </Button>
                    )}
                    <CodeButton name={p.name} repo={p.repo} />
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-xl font-semibold">Smaller projects</h3>
        <ul className="mt-3 mb-6 divide-y border-y">
          {more.map((p) => (
            <li key={p.repo} className="grid gap-1 py-4 md:grid-cols-[1fr_2fr] md:gap-8">
              <a href={`${github}/${p.repo}`} className="font-semibold underline decoration-primary underline-offset-4 hover:decoration-2">
                {p.name}
              </a>
              <p>{p.about}</p>
            </li>
          ))}
        </ul>
        <Button asChild variant="link" className="h-10 px-0 text-base underline">
          <a href={`${github}?tab=repositories`}>See all my repos on GitHub</a>
        </Button>
      </section>

      {badges.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-14">
          <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">Trophy case</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {badges.map((b) => (
              <li key={b.id}>
                <a
                  href={`https://www.credly.com/badges/${b.id}`}
                  className="flex h-full flex-col items-center gap-3 rounded-xl bg-card p-5 text-center ring-1 ring-foreground/10 hover:ring-primary"
                >
                  <img src={b.image} alt="" width="120" height="120" loading="lazy" className="size-30 object-contain" />
                  <span className="font-semibold">{b.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {b.issuer}, {monthYear(b.date)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="link" className="mt-2 h-10 px-0 text-base underline">
            <a href="https://www.credly.com/users/william-thacher">See them on Credly</a>
          </Button>
        </section>
      )}
    </>
  )
}
