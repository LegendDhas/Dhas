import { createFileRoute, Link } from '@tanstack/react-router'
import { allBlogs } from 'content-collections'
import { marked } from 'marked'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar } from 'lucide-react'

export const Route = createFileRoute('/blog/$slug')({
  component: BlogPost,
})

function BlogPost() {
  const { slug } = Route.useParams()
  const post = allBlogs.find((p) => p._meta.path === slug)

  if (!post) {
    return (
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="mb-4 text-2xl text-[var(--ivory)]">
            Post not found
          </h1>
          <Link to="/" className="text-[var(--metal-gold)] hover:text-[var(--signal-red)]">
            Back to home
          </Link>
        </div>
      </div>
    )
  }

  const html = marked(post.content)

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
      <article className="glass-card rounded-xl p-6 md:p-8">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-[var(--ivory)]/78 transition hover:text-[var(--signal-red)]"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <header className="mb-8">
          <h1 className="text-4xl text-[var(--ivory)]">{post.title}</h1>
          <div className="mb-4 mt-4 flex items-center gap-3 text-[var(--ivory)]/66">
            <Calendar size={16} />
            <time>
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span>·</span>
            <span>{post.author}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <div
          className="prose prose-invert max-w-none prose-headings:text-[var(--ivory)] prose-p:text-[var(--ivory)]/84 prose-strong:text-[var(--metal-gold)]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
      </div>
  )
}
