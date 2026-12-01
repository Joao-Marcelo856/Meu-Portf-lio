import { aboutItems } from '../data/portfolio'

function AboutGraphic({ id }) {
  if (id === 'de-onde') {
    return (
      <div
        aria-hidden="true"
        className="relative mt-5 flex items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-bg/80 p-4"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,108,246,0.22)_0%,transparent_70%)]" />
        <svg viewBox="0 0 260 90" className="relative h-20 w-full max-w-[260px]">
          <defs>
            <pattern id="locGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#262636"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="260" height="90" rx="8" fill="url(#locGrid)" opacity="0.6" />
          <circle cx="130" cy="45" r="34" fill="#7c6cf6" opacity="0.12" />
          <circle cx="130" cy="45" r="22" fill="#7c6cf6" opacity="0.2" stroke="#7c6cf6" strokeWidth="1" strokeDasharray="3 3" />
          <path
            d="M130 22 C120.6 22 113 29.6 113 39 C113 51.5 130 67 130 67 C130 67 147 51.5 147 39 C147 29.6 139.4 22 130 22 Z"
            fill="#7c6cf6"
          />
          <circle cx="130" cy="39" r="5.5" fill="#f4f4f7" />
        </svg>
      </div>
    )
  }

  if (id === 'o-que-construo') {
    return (
      <div
        aria-hidden="true"
        className="relative hidden shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-bg/80 p-4 sm:flex sm:w-56"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,91,0.18)_0%,transparent_72%)]" />
        <svg viewBox="0 0 180 100" className="relative h-24 w-44">
          <rect x="8" y="12" width="102" height="76" rx="8" fill="#13131c" stroke="#34344c" strokeWidth="1.5" />
          <rect x="18" y="24" width="48" height="7" rx="3.5" fill="#7c6cf6" opacity="0.85" />
          <rect x="18" y="38" width="76" height="7" rx="3.5" fill="#f4f4f7" opacity="0.22" />
          <rect x="18" y="52" width="60" height="7" rx="3.5" fill="#38bdf8" opacity="0.7" />
          <rect x="18" y="66" width="42" height="7" rx="3.5" fill="#34d399" opacity="0.65" />

          <rect x="122" y="20" width="50" height="26" rx="6" fill="#1b1b29" stroke="#7c6cf6" strokeWidth="1.2" />
          <circle cx="133" cy="33" r="3" fill="#34d399" />
          <rect x="141" y="30" width="22" height="6" rx="3" fill="#a1a1b5" opacity="0.6" />

          <rect x="122" y="54" width="50" height="26" rx="6" fill="#1b1b29" stroke="#f9735b" strokeWidth="1.2" />
          <circle cx="133" cy="67" r="3" fill="#f9735b" />
          <rect x="141" y="64" width="22" height="6" rx="3" fill="#a1a1b5" opacity="0.6" />

          <path d="M110 33 L122 33" stroke="#7c6cf6" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M110 67 L122 67" stroke="#f9735b" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      </div>
    )
  }

  return null
}

function AboutIcon({ id }) {
  if (id === 'de-onde') {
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
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    )
  }

  if (id === 'o-que-construo') {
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
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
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
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}

export function About() {
  const [whoAmI, whereFrom, whatIBuild] = aboutItems

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Sobre mim
        </p>
        <h2
          id="sobre-heading"
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl"
        >
          Sobre mim
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-12">
        <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-7 md:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-accent/15 blur-2xl"
          />
          <div className="relative">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg/90">
              <AboutIcon id={whoAmI.id} />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-text">
              {whoAmI.question}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {whoAmI.answer}
            </p>
          </div>
        </article>

        <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-7 md:col-span-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 left-1/2 h-36 w-48 -translate-x-1/2 rounded-full bg-accent/15 blur-2xl"
          />
          <div className="relative">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg/90">
              <AboutIcon id={whereFrom.id} />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-text">
              {whereFrom.question}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {whereFrom.answer}
            </p>
          </div>
          <AboutGraphic id={whereFrom.id} />
        </article>

        <article className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-7 md:col-span-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-10 h-44 w-56 rounded-full bg-accent-warm/15 blur-2xl"
          />
          <div className="relative max-w-2xl">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg/90">
              <AboutIcon id={whatIBuild.id} />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-text">
              {whatIBuild.question}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {whatIBuild.answer}
            </p>
          </div>
          <AboutGraphic id={whatIBuild.id} />
        </article>
      </div>
    </section>
  )
}
