import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Send } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-4xl items-center justify-center px-4 py-10">
        <div className="glass-card w-full max-w-xl rounded-xl px-6 py-10 text-center md:px-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--gold-muted)]/70 bg-[rgba(34,28,28,0.85)]">
            <Mail className="h-8 w-8 text-[var(--metal-gold)]" />
          </div>
          <h2 className="text-3xl text-[var(--ivory)]">
            Message Sent!
          </h2>
          <p className="mb-6 mt-3 text-sm leading-relaxed text-[var(--ivory)]/78">
            Thanks for reaching out. A reply will follow as soon as possible.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="rounded-md border border-[var(--metal-gold)] bg-[var(--metal-gold)] px-6 py-2 text-sm font-semibold uppercase tracking-[0.1em] text-[var(--charcoal-soft)] transition hover:brightness-95"
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
      <div className="mb-8 max-w-2xl">
        <h1 className="headline-fade text-4xl md:text-5xl">Contact</h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--ivory)]/82">
          For collaborations, freelance modeling, or portfolio feedback, send a message below.
        </p>
      </div>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={(e) => {
            e.preventDefault()
            const form = e.currentTarget
            const formData = new FormData(form)
            fetch('/contact.html', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams(
                formData as unknown as Record<string, string>,
              ).toString(),
            })
              .then(() => setSubmitted(true))
          }}
          className="glass-card space-y-6 rounded-xl p-6 md:p-8"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Don't fill this out: <input name="bot-field" />
            </label>
          </p>

          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm uppercase tracking-[0.12em] text-[var(--metal-gold)]"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full rounded-md border border-[var(--gold-muted)]/60 bg-[rgba(28,24,24,0.72)] px-4 py-3 text-[var(--ivory)] outline-none transition focus:border-[var(--metal-gold)] focus:ring-2 focus:ring-[var(--metal-gold)]/40"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm uppercase tracking-[0.12em] text-[var(--metal-gold)]"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full rounded-md border border-[var(--gold-muted)]/60 bg-[rgba(28,24,24,0.72)] px-4 py-3 text-[var(--ivory)] outline-none transition focus:border-[var(--metal-gold)] focus:ring-2 focus:ring-[var(--metal-gold)]/40"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm uppercase tracking-[0.12em] text-[var(--metal-gold)]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="w-full resize-none rounded-md border border-[var(--gold-muted)]/60 bg-[rgba(28,24,24,0.72)] px-4 py-3 text-[var(--ivory)] outline-none transition focus:border-[var(--metal-gold)] focus:ring-2 focus:ring-[var(--metal-gold)]/40"
              placeholder="Your message..."
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--metal-gold)] bg-[var(--metal-gold)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-[var(--charcoal-soft)] transition hover:brightness-95"
          >
            <Send size={16} />
            Send Message
          </button>
        </form>
      </div>
  )
}
