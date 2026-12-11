import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { monthYear, type Cert } from "@/lib/credly"

type Entry = { title: string; href?: string; sub: string; points: string[] }

const sections: { name: string; entries: Entry[] }[] = [
  {
    name: "Education",
    entries: [
      {
        title: "University of South Carolina",
        sub: "B.S. in Computer Science, expected May 2027",
        points: [
          "Concentration in Cybersecurity, minors in Data Science and Economics",
          "GPA 3.76/4.00",
          "Capstone Scholar, President's List, Dean's List",
        ],
      },
    ],
  },
  {
    name: "Experience",
    entries: [
      {
        title: "Full-Stack Developer, Congaree Systems",
        sub: "Columbia, SC. June 2025 to present",
        points: [
          "Built a React/TypeScript operations dashboard and progress tracker backed by Node APIs, used daily by staff across 50+ locations",
          "Developed a Rust TUI that guides clients through local server setup, reducing setup help requests by 70%",
          "Worked on and updated the GitHub Actions CI/CD pipeline",
          "Designed a dynamic email service that automated 55 tables of client business information for managers across 50+ locations",
          "Resolved 300+ bugs across TypeScript and Python services, reducing support tickets by 30% for 500+ monthly clients",
          "Lead maintainer of PostgreSQL databases used to build analytics and maintain system integrity",
        ],
      },
      {
        title: "Teacher, Black Rocket Productions",
        sub: "Reston, VA. May 2024 to August 2024",
        points: [
          "Designed and taught lessons in Java fundamentals, VFX, video production and 3D modeling",
          "Adapted lessons and project difficulty to each student's skill level, with extension challenges for advanced students and extra support for those who were struggling",
          "Led classes of up to 22 students in person and virtually, running small-group work to keep students engaged through 4-hour sessions",
        ],
      },
    ],
  },
  {
    name: "Projects",
    entries: [
      {
        title: "SLM-Linked",
        href: "https://github.com/wthacher27/SLM-Linked",
        sub: "Python, PyTorch, Hugging Face",
        points: [
          "Trained a 13M-parameter, 6-layer Llama-architecture language model from scratch, with a custom 8k-vocab byte-level BPE tokenizer, to generate LinkedIn posts from prompts",
          "Built a data pipeline that aggregates 199k posts (76 MB) from Kaggle and Hugging Face, auto-detects text columns, normalizes Unicode, and filters non-English and near-duplicate posts",
          "Fixed memory thrashing on Apple Silicon by bucketing batch padding widths, and added early stopping on validation loss",
        ],
      },
      {
        title: "Workout Tracker",
        href: "https://github.com/wthacher27/548",
        sub: "Java, Spring Boot, Angular, MySQL, Docker",
        points: [
          "Developed a three-tier web app with a Spring Boot REST API, an Angular 19 frontend with server-side rendering, and a MySQL database",
          "Implemented session-based authentication and role-based access control, limiting regular users to their own records",
          "Containerized all three tiers with Docker Compose and wrote a full deployment guide",
        ],
      },
    ],
  },
  {
    name: "Leadership",
    entries: [
      {
        title: "Vice President, ACM",
        sub: "Columbia, SC. August 2024 to present",
        points: [
          "Organize events for 100+ members, including industry speaker talks, company luncheons, and a multi-day trip to All Things Open AI",
          "Co-lead skills workshops on topics outside USC's core curriculum",
        ],
      },
    ],
  },
]

const skills = {
  Languages: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "R", "C", "C++", "Rust", "RISC-V Assembly"],
  "Frameworks and libraries": ["React", "Angular", "Spring Boot", "PyTorch", "Hugging Face", "JavaFX"],
  Tools: ["Git", "GitHub Actions", "Docker", "Docker Compose", "Maven", "Linux", "PostgreSQL", "MySQL"],
}

const link = "underline decoration-primary underline-offset-4 hover:decoration-2"

function Section({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section>
      <Separator className="my-8 print:my-2" />
      <div className="grid gap-4 md:grid-cols-[1fr_3fr] md:gap-10 print:grid-cols-[1fr_5fr]">
        <h2 className="font-heading text-xl font-semibold print:text-base">{name}</h2>
        <div className="space-y-7 print:space-y-3">{children}</div>
      </div>
    </section>
  )
}

export function Resume({ badges }: { badges: Cert[] }) {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-8 pb-12 leading-relaxed md:pt-12 print:p-0 print:leading-snug">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-5xl print:text-3xl">William Thacher</h1>
        <Button asChild className="h-10 px-4 print:hidden">
          <a href="/resume.pdf" download="William Thacher Resume.pdf">Download PDF</a>
        </Button>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        <a className={link} href="mailto:will@thacher.net">will@thacher.net</a>
        <a className={link} href="https://linkedin.com/in/wst2004">linkedin.com/in/wst2004</a>
        <a className={link} href="https://github.com/wthacher27">github.com/wthacher27</a>
      </p>

      {sections.map((s) => (
        <Section key={s.name} name={s.name}>
          {s.entries.map((e) => (
            <article key={e.title} className="break-inside-avoid">
              <h3 className="text-lg font-semibold print:text-sm">
                {e.href ? <a className={link} href={e.href}>{e.title}</a> : e.title}
              </h3>
              <p className="text-muted-foreground">{e.sub}</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 print:mt-1 print:space-y-0.5">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </Section>
      ))}

      {badges.length > 0 && (
        <Section name="Certifications">
          <ul className="space-y-1.5 print:space-y-0.5">
            {badges.map((b) => (
              <li key={b.id}>
                <a className={`${link} font-semibold`} href={`https://www.credly.com/badges/${b.id}`}>{b.name}</a>
                <span className="text-muted-foreground">, {b.issuer}, {monthYear(b.date)}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section name="Skills">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="break-inside-avoid">
            <h3 className="text-lg font-semibold print:text-sm">{group}</h3>
            <div className="mt-2 flex flex-wrap gap-1.5 print:mt-1">
              {items.map((i) => (
                <Badge key={i} variant="secondary" className="h-7 px-3 text-sm print:h-5 print:px-2 print:text-xs">
                  {i}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </Section>
    </div>
  )
}
