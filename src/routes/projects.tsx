import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { ExternalLink, Github } from 'lucide-react'

export const Route = createFileRoute('/projects')({
  component: Projects,
})

function Projects() {
  const ordered = [...allProjects]

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
      <div className="mb-10 max-w-3xl">
        <h1 className="headline-fade text-4xl md:text-5xl">Selected Works</h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ivory)]/82 md:text-lg">
          Every project combines practical Blender workflows with a focused visual language. Photoshop is used for
          detail passes and mood refinement where it improves the final render story.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {ordered.map((project) => (
          <article key={project._meta.path} className="glass-card flex flex-col rounded-xl p-6">
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--metal-gold)]">Case Study</p>
            <h2 className="mt-2 text-2xl text-[var(--ivory)]">{project.title}</h2>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--ivory)]/76">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--gold-muted)]/60 px-3 py-1 text-xs uppercase tracking-[0.08em] text-[var(--ivory)]/86"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[var(--ivory)]/80 transition-colors hover:text-[var(--signal-red)]"
                >
                  <Github size={16} />
                  GitHub
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[var(--metal-gold)] transition-colors hover:text-[var(--signal-red)]"
                >
                  <ExternalLink size={16} />
                  Live Showcase
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
