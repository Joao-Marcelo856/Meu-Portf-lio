import { projects } from '../data/portfolio'

function ProjectIcon({ type }) {
  if (type === 'bell') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-text"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-text"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18" />
      <path d="M12 3a14 14 0 0 0 0 18" />
    </svg>
  )
}

function ProjectPreview({ project }) {
  const isEvent = project.id === 'landing-page-evento'

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#1a1829] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 h-36 w-3/4 -translate-x-1/2 rounded-full bg-accent/35 blur-2xl"
      />
      <div className="relative flex flex-col justify-between gap-4 rounded-xl border border-white/15 bg-gradient-to-br from-white/10 via-accent/20 to-bg/80 p-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-text/75">
            {isEvent ? 'PWA • Mobile-First' : 'Real-Time • API'}
          </p>
          <p className="mt-1 font-display text-base font-semibold text-text">
            {isEvent ? project.liveLabel : 'Envio e exibição instantânea'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-text px-3.5 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
            >
              Acessar site
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/25 bg-bg/60 px-3.5 py-2 text-xs font-medium text-text transition-colors hover:bg-bg"
            >
              Ver código
            </a>
          )}
          {!project.liveUrl && !project.codeUrl && (
            <span className="rounded-lg border border-white/20 bg-bg/50 px-3 py-1.5 font-mono text-xs text-text/85">
              Projeto em grupo
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Portfólio
        </p>
        <h2
          id="projetos-heading"
          className="mt-2 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl"
        >
          Projetos
        </h2>
      </div>

      <ul className="flex flex-col gap-6">
        {projects.map((project) => (
          <li key={project.id}>
            <article className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_at_bottom,rgba(124,108,246,0.18)_0%,transparent_70%)]"
              />

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg/80">
                    <ProjectIcon type={project.iconType} />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-text sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    <span className="font-medium text-text">O que é: </span>
                    {project.whatItIs}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    <span className="font-medium text-text">
                      {project.roleLabel}:{' '}
                    </span>
                    {project.contribution}
                  </p>

                  <ul
                    aria-label={`Tecnologias usadas em ${project.title}`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-bg/70 px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative w-full lg:max-w-sm">
                  <ProjectPreview project={project} />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
