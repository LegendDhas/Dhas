import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Ari Voss | 3D Artist Portfolio',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="selection:bg-[var(--signal-red)]/30 selection:text-[var(--ivory)]">
        <div className="relative min-h-screen">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(201,165,92,0.2),transparent_40%),radial-gradient(circle_at_25%_15%,rgba(141,30,30,0.18),transparent_45%),linear-gradient(180deg,var(--background),#141212)]"
          />
          <header className="sticky top-0 z-50 border-b border-[var(--gold-muted)]/30 bg-[rgba(16,14,14,0.82)] backdrop-blur-md">
            <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-8">
              <Link
                to="/"
                className="text-sm uppercase tracking-[0.32em] text-[var(--metal-gold)] transition-colors hover:text-[var(--ivory)]"
              >
                Ari Voss Studio
              </Link>
              <div className="flex items-center gap-5 text-xs uppercase tracking-[0.16em] text-[var(--ivory)]/85 md:text-sm">
                <Link to="/" className="transition-colors hover:text-[var(--signal-red)]">
                  Home
                </Link>
                <Link to="/projects" className="transition-colors hover:text-[var(--signal-red)]">
                  Works
                </Link>
                <Link to="/resume" className="transition-colors hover:text-[var(--signal-red)]">
                  Journey
                </Link>
                <Link to="/contact" className="transition-colors hover:text-[var(--signal-red)]">
                  Contact
                </Link>
              </div>
            </nav>
          </header>

          <main>{children}</main>
        </div>
        <Scripts />
      </body>
    </html>
  )
}
