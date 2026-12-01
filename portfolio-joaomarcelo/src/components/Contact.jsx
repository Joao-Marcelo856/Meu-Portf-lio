import { contactInfo } from '../data/portfolio'

function ContactIcon({ type }) {
  if (type === 'github') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 text-text"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
        />
      </svg>
    )
  }

  if (type === 'linkedin') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
        <path
          fill="#FFFFFF"
          d="M7.5 10v7.5H5V10h2.5zm-1.25-4a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9zM19 17.5h-2.5v-3.9c0-.93-.02-2.12-1.29-2.12-1.3 0-1.5 1.01-1.5 2.06v3.96H11.2V10h2.4v1.02h.03c.33-.63 1.15-1.3 2.37-1.3 2.54 0 3 1.67 3 3.84v3.94z"
        />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 text-accent-warm"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  )
}

const contactLinks = [
  {
    type: 'email',
    label: 'E-mail',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    external: false,
    glowClass: 'bg-accent-warm/15',
  },
  {
    type: 'github',
    label: 'GitHub',
    value: 'github.com/Joao-Marcelo856',
    href: contactInfo.github,
    external: true,
    glowClass: 'bg-accent/15',
  },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    value: 'João Marcelo Monteiro de Oliveira',
    href: contactInfo.linkedin,
    external: true,
    glowClass: 'bg-[#0A66C2]/20',
  },
]

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 h-48 w-64 rounded-full bg-accent/12 blur-3xl"
        />

        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Contato
          </p>
          <h2
            id="contato-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl"
          >
            Contato
          </h2>
        </div>

        <ul className="relative mt-8 grid gap-4 md:grid-cols-3">
          {contactLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-bg p-5 transition-colors hover:border-accent/70 hover:bg-surface-hover"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full blur-2xl transition-opacity group-hover:opacity-100 opacity-70 ${item.glowClass}`}
                />

                <div className="relative flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface">
                    <ContactIcon type={item.type} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-text"
                  >
                    -&gt;
                  </span>
                </div>

                <div className="relative mt-5">
                  <span className="block font-mono text-xs uppercase tracking-wider text-muted">
                    {item.label}
                  </span>
                  <span className="mt-1.5 block break-words text-sm font-medium text-text sm:text-base">
                    {item.value}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
