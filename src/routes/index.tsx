import { createFileRoute, Link } from '@tanstack/react-router'
import { allJobs, allProjects } from 'content-collections'
import { ArrowRight, Blocks, Paintbrush2, Sparkles } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const pillars = [
  {
    title: '3D Modeling In Blender',
    description:
      'Hard-surface and organic work centered on clean silhouettes, believable materials, and scene storytelling.',
    icon: Blocks,
  },
  {
    title: '2D Support In Photoshop',
    description:
      'Texture paint-overs, concept framing, and presentation boards that support the final 3D renders.',
    icon: Paintbrush2,
  },
  {
    title: 'Artist Journey',
    description:
      'A continuous process of studying form, lighting, and visual narrative through personal and client-led projects.',
    icon: Sparkles,
  },
]

function HomePage() {
  const featuredProjects = allProjects.slice(0, 2)
  const timelinePreview = [...allJobs]
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
    .slice(0, 2)

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
      <section className="mb-18 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-8">
          <p className="inline-flex w-fit rounded-full border border-[var(--gold-muted)]/70 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[var(--metal-gold)]">
            Personal Portfolio
          </p>
          <h1 className="headline-fade max-w-3xl text-4xl leading-tight md:text-6xl">
            Minimal visual craft for 3D worlds, cinematic props, and artist-led storytelling.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--ivory)]/82 md:text-lg">
            This portfolio documents focused 3D modeling in Blender, selective 2D design support in Photoshop, and
            a practical journey of becoming a better 3D artist one project at a time.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--metal-gold)] bg-[var(--metal-gold)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--charcoal-soft)] transition hover:brightness-95"
            >
              View Selected Works
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--gold-muted)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--ivory)] transition hover:border-[var(--signal-red)] hover:text-[var(--signal-red)]"
            >
              Read Artist Journey
            </Link>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--metal-gold)]/95">Focus Areas</p>
          <div className="mt-6 grid gap-4 text-sm">
            <div className="rounded-md border border-[var(--gold-muted)]/40 bg-[rgba(29,24,24,0.7)] p-4">
              <p className="text-[var(--ivory)]/68">Primary Tool</p>
              <p className="mt-1 font-semibold text-[var(--ivory)]">Blender 3D Modeling + Lighting</p>
            </div>
            <div className="rounded-md border border-[var(--gold-muted)]/40 bg-[rgba(29,24,24,0.7)] p-4">
              <p className="text-[var(--ivory)]/68">Support Tool</p>
              <p className="mt-1 font-semibold text-[var(--ivory)]">Photoshop Paint-Over + Texture Polish</p>
            </div>
            <div className="rounded-md border border-[var(--signal-red)]/55 bg-[rgba(56,19,19,0.45)] p-4">
              <p className="text-[var(--ivory)]/68">Current Direction</p>
              <p className="mt-1 font-semibold text-[var(--ivory)]">Stylized realism with dramatic lighting passes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-18">
        <h2 className="mb-7 text-3xl text-[var(--ivory)]">Core Craft</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="glass-card rounded-xl p-6 transition hover:-translate-y-0.5">
              <pillar.icon className="mb-4 text-[var(--metal-gold)]" size={20} />
              <h3 className="text-xl text-[var(--ivory)]">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ivory)]/75">{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-18">
        <div className="mb-7 flex items-end justify-between gap-4">
          <h2 className="text-3xl text-[var(--ivory)]">Selected Works</h2>
          <Link
            to="/projects"
            className="text-sm uppercase tracking-[0.12em] text-[var(--metal-gold)] transition hover:text-[var(--signal-red)]"
          >
            View all work
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <article key={project._meta.path} className="glass-card rounded-xl p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--metal-gold)]">Project</p>
              <h3 className="mt-2 text-2xl text-[var(--ivory)]">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ivory)]/74">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--gold-muted)]/60 px-3 py-1 text-xs uppercase tracking-[0.08em] text-[var(--ivory)]/84"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-7 text-3xl text-[var(--ivory)]">Journey Snapshot</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {timelinePreview.map((item) => (
            <article key={`${item.company}-${item.jobTitle}`} className="glass-card rounded-xl p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--metal-gold)]">
                {new Date(item.startDate).getFullYear()} - {item.endDate ? new Date(item.endDate).getFullYear() : 'Present'}
              </p>
              <h3 className="mt-2 text-xl text-[var(--ivory)]">{item.jobTitle}</h3>
              <p className="mt-1 text-sm text-[var(--signal-red)]/95">{item.company}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ivory)]/74">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
