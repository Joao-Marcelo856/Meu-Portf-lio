import { skillGroups } from '../data/portfolio'

function SkillIcon({ name }) {
  switch (name) {
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v17l6-1.6L19.3 3.5H12z" />
          <path
            fill="#FFF"
            d="M12 10.5H8.5l-.2-2.2H12V6H6l.6 6.7H12v-2.2zm0 5.9l-2.8-.8-.2-2H6.8l.3 3.8 4.9 1.4v-2.4zm0-5.9v2.2h2.7l-.3 2.9-2.4.7v2.4l4.5-1.3.6-6.9H12zm0-4.5v2.3h5.4l.2-2.3H12z"
          />
        </svg>
      )
    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.5v17l6-1.6L19.3 3.5H12z" />
          <path
            fill="#FFF"
            d="M12 10.5H7.2l.2 2.2H12v-2.2zm0-4.5H6.4l.2 2.2H12V6zm0 10.4l-2.7-.7-.2-2H6.9l.3 3.8 4.8 1.3v-2.4zm5.4-10.4H12v2.2h3.1l-.2 2.3H12v2.2h2.7l-.3 2.9-2.4.7v2.4l4.5-1.3.9-11.4z"
          />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            fill="#09090F"
            d="M10.7 16.9c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-4.6h1.5v4.6zm3.8 2.1c-1.3 0-2.2-.6-2.7-1.5l1.2-.7c.3.5.7.9 1.5.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.8c-.3-.5-.6-.7-1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 1l.4.2c1.3.5 2 1.1 2 2.4 0 1.3-1.1 2.1-2.5 2.1z"
          />
        </svg>
      )
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z"
          />
        </svg>
      )
    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path
            fill="#7C6CF6"
            d="M21.4 5.2l-8.9 16c-.3.5-1 .5-1.3 0L2.6 5.2c-.3-.6.2-1.3.8-1.2l8.6 1.5c.1 0 .3 0 .4 0L20.6 4c.6-.1 1.1.6.8 1.2z"
          />
          <path
            fill="#FBBF24"
            d="M15.8 3.2L9.7 4.4c-.2 0-.4.2-.4.5l-.4 6.6c0 .3.3.6.6.5l1.7-.4c.3-.1.6.2.5.6l-.5 2.5c-.1.4.3.7.7.6l1.1-.3c.4-.1.7.2.6.6l-.8 3.9c-.1.3.4.5.6.2l.1-.2 6.6-13.1c.1-.3-.1-.6-.4-.5l-1.8.3c-.3.1-.6-.2-.5-.6l1.1-3.8c.1-.3-.2-.7-.6-.6z"
          />
        </svg>
      )
    case 'PWA':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="4" y="2" width="16" height="20" rx="3" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="1.6" />
          <path fill="#38bdf8" d="M13.2 6.5L8.5 13h3.2l-.9 4.5 4.7-6.5h-3.2l.9-4.5z" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path
            fill="#339933"
            d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z"
          />
          <path
            fill="#f4f4f7"
            d="M12 7.2c-2.6 0-4.6 2-4.6 4.8s2 4.8 4.6 4.8c2.2 0 3.7-1.1 4.2-2.8h-2c-.3.7-1.1 1.2-2.2 1.2-1.6 0-2.6-1.2-2.6-3.2s1-3.2 2.6-3.2c1.1 0 1.9.5 2.2 1.2h2c-.5-1.7-2-2.8-4.2-2.8z"
          />
        </svg>
      )
    case 'Express':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="4" fill="#1f1f2e" stroke="#a1a1b5" strokeWidth="1.4" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#f4f4f7"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            fontWeight="700"
          >
            ex
          </text>
        </svg>
      )
    case 'REST APIs':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 text-accent"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M8.3 10.9L15.7 7.1" />
          <path d="M8.3 13.1L15.7 16.9" />
        </svg>
      )
    case 'MySQL':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0"
          fill="none"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <ellipse cx="12" cy="6" rx="7" ry="3" fill="#4479A1" stroke="#60a5fa" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" stroke="#60a5fa" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" stroke="#F29111" />
        </svg>
      )
    default:
      return null
  }
}

function GroupIcon({ category }) {
  if (category === 'Back-end') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-accent-warm"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="14" width="18" height="6" rx="2" />
        <circle cx="7" cy="7" r="1" fill="currentColor" />
        <circle cx="7" cy="17" r="1" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 18v2" />
    </svg>
  )
}

export function Skills() {
  return (
    <section
      id="habilidades"
      aria-labelledby="habilidades-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Tecnologias
        </p>
        <h2
          id="habilidades-heading"
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl"
        >
          O que eu sei usar
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-12 h-40 w-40 rounded-full bg-accent/12 blur-2xl"
            />
            <div className="relative flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg/90">
                <GroupIcon category={group.category} />
              </span>
              <h3 className="font-display text-xl font-semibold text-text">
                {group.category}
              </h3>
            </div>

            <ul className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-3 rounded-xl border border-border bg-bg/90 px-3.5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent/60 hover:bg-surface-hover"
                >
                  <SkillIcon name={skill} />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
