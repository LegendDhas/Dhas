import { marked } from 'marked'

import { createFileRoute } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'

export const Route = createFileRoute('/resume')({
  component: ArtistJourney,
})

function ArtistJourney() {
  const jobs = [...allJobs].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
      <section className="mb-12 max-w-3xl">
        <h1 className="headline-fade text-4xl md:text-5xl">Journey as a 3D Artist</h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ivory)]/82 md:text-lg">
          The timeline below tracks practical growth through client work, personal studies, and consistent refinement
          of Blender and Photoshop workflows.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="mb-6 text-3xl text-[var(--ivory)]">Experience Timeline</h2>
        <div className="space-y-5">
          {jobs.map((job) => (
            <article key={`${job.company}-${job.jobTitle}`} className="glass-card rounded-xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl text-[var(--ivory)]">{job.jobTitle}</h3>
                  <p className="mt-1 text-sm uppercase tracking-[0.12em] text-[var(--signal-red)]">{job.company}</p>
                  <p className="mt-1 text-sm text-[var(--ivory)]/68">{job.location}</p>
                </div>
                <p className="rounded-full border border-[var(--gold-muted)]/60 px-3 py-1 text-xs uppercase tracking-[0.1em] text-[var(--metal-gold)]">
                  {new Date(job.startDate).getFullYear()} - {job.endDate ? new Date(job.endDate).getFullYear() : 'Present'}
                </p>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[var(--ivory)]/75">{job.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--gold-muted)]/60 px-3 py-1 text-xs uppercase tracking-[0.08em] text-[var(--ivory)]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {job.content && (
                <div
                  className="prose prose-invert mt-6 max-w-none prose-headings:text-[var(--ivory)] prose-p:text-[var(--ivory)]/82 prose-strong:text-[var(--metal-gold)]"
                  dangerouslySetInnerHTML={{
                    __html: marked(job.content),
                  }}
                />
              )}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-3xl text-[var(--ivory)]">Learning and Training</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {allEducations.map((education) => (
            <article key={education.school} className="glass-card rounded-xl p-6">
              <h3 className="text-2xl text-[var(--ivory)]">{education.school}</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.12em] text-[var(--metal-gold)]">
                {new Date(education.startDate).getFullYear()} - {education.endDate ? new Date(education.endDate).getFullYear() : 'Present'}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ivory)]/78">{education.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {education.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--gold-muted)]/60 px-3 py-1 text-xs uppercase tracking-[0.08em] text-[var(--ivory)]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {education.content && (
                <div
                  className="prose prose-invert mt-6 max-w-none prose-headings:text-[var(--ivory)] prose-p:text-[var(--ivory)]/82 prose-strong:text-[var(--metal-gold)]"
                  dangerouslySetInnerHTML={{
                    __html: marked(education.content),
                  }}
                />
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
