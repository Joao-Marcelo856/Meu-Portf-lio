import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/portfolio'

function sanitizeUrl(url) {
  if (!url) return null
  return url.trim().replace(/^\((.*)\)$/, '$1')
}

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

function GripIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-4 w-4 text-muted"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="5" cy="4" r="1.2" />
      <circle cx="11" cy="4" r="1.2" />
      <circle cx="5" cy="8" r="1.2" />
      <circle cx="11" cy="8" r="1.2" />
      <circle cx="5" cy="12" r="1.2" />
      <circle cx="11" cy="12" r="1.2" />
    </svg>
  )
}

function StackViewIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="3" width="12" height="10" rx="2" />
      <path d="M6 15.5h8" />
      <path d="M7.5 18h5" />
    </svg>
  )
}

function GridViewIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="11" y="3" width="6" height="6" rx="1.5" />
      <rect x="3" y="11" width="6" height="6" rx="1.5" />
      <rect x="11" y="11" width="6" height="6" rx="1.5" />
    </svg>
  )
}

function ProjectLinks({ project }) {
  const liveHref = sanitizeUrl(project.liveUrl)
  const codeHref = sanitizeUrl(project.codeUrl)

  return (
    <div className="flex flex-wrap gap-2">
      {liveHref && (
        <a
          href={liveHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-text px-3.5 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
        >
          Acessar site
        </a>
      )}
      {codeHref && (
        <a
          href={codeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-white/25 bg-bg/60 px-3.5 py-2 text-xs font-medium text-text transition-colors hover:bg-bg"
        >
          Ver código
        </a>
      )}
      {!liveHref && !codeHref && (
        <span className="rounded-lg border border-white/20 bg-bg/50 px-3 py-1.5 font-mono text-xs text-text/85">
          Projeto em grupo
        </span>
      )}
    </div>
  )
}

function ProjectPreview({ project }) {
  const isEvent = project.id === 'landing-page-evento'
  const subtitle = project.liveLabel || (isEvent ? 'PWA • Mobile-First' : 'Real-Time • API')
  const badge = isEvent ? 'PWA • Mobile-First' : 'Back-end • API'

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#1a1829] p-4 sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 h-36 w-3/4 -translate-x-1/2 rounded-full bg-accent/35 blur-2xl"
      />
      <div className="relative flex flex-col justify-between gap-4 rounded-xl border border-white/15 bg-gradient-to-br from-white/10 via-accent/20 to-bg/80 p-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-text/75">
            {badge}
          </p>
          <p className="mt-1 truncate font-display text-base font-semibold text-text">
            {subtitle}
          </p>
        </div>

        <ProjectLinks project={project} />
      </div>
    </div>
  )
}

export function Projects() {
  const [viewMode, setViewMode] = useState('focused') // 'focused' | 'grid'
  const [orderedProjects, setOrderedProjects] = useState(() => projects)
  const [focusedIndex, setFocusedIndex] = useState(0)

  // Estado de arraste e arremesso 3D no modo focado
  const [dragOffset, setDragOffset] = useState(0)
  const [isDraggingCard, setIsDraggingCard] = useState(false)
  const [throwDirection, setThrowDirection] = useState(0) // -1 esquerda, 1 direita, 0 repouso
  const [deckAnimKey, setDeckAnimKey] = useState(0)
  const dragRef = useRef({ active: false, startX: 0, pointerId: null })
  const timerRef = useRef(null)

  // Estado de arraste para reordenar no modo em grade
  const [draggedGridIndex, setDraggedGridIndex] = useState(null)
  const [dragOverGridIndex, setDragOverGridIndex] = useState(null)

  const total = orderedProjects.length
  const safeFocusedIndex = total > 0 ? focusedIndex % total : 0
  const activeProject = orderedProjects[safeFocusedIndex]

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function triggerCardSwap(delta, exitDir) {
    if (total <= 1 || throwDirection !== 0) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDragOffset(0)
      setFocusedIndex((prev) => (prev + delta + total) % total)
      return
    }

    setThrowDirection(exitDir)
    setDragOffset(exitDir * 280)

    timerRef.current = setTimeout(() => {
      setThrowDirection(0)
      setDragOffset(0)
      setFocusedIndex((prev) => (prev + delta + total) % total)
      setDeckAnimKey((k) => k + 1)
    }, 240)
  }

  function handlePointerDown(e) {
    if (total <= 1 || throwDirection !== 0) return
    if (e.target.closest('a, button')) return
    dragRef.current = {
      active: true,
      startX: e.clientX,
      pointerId: e.pointerId,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDraggingCard(true)
  }

  function handlePointerMove(e) {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    setDragOffset(dx)
  }

  function handlePointerEnd(e) {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    dragRef.current.active = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setIsDraggingCard(false)

    if (dx < -55) {
      triggerCardSwap(1, -1)
    } else if (dx > 55) {
      triggerCardSwap(-1, 1)
    } else {
      setDragOffset(0)
    }
  }

  function handleFocusedKeyDown(e) {
    if (total <= 1) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      triggerCardSwap(1, -1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      triggerCardSwap(-1, 1)
    }
  }

  function moveGridItem(fromIndex, toIndex) {
    if (fromIndex === null || toIndex === null || fromIndex === toIndex) return
    setOrderedProjects((prev) => {
      const next = [...prev]
      const [moved] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, moved)
      return next
    })
    setFocusedIndex(toIndex)
  }

  function formatNum(num) {
    return String(num).padStart(2, '0')
  }

  // Progresso dinâmico para animar o cartão de trás subindo enquanto arrasta
  const dragProgress = Math.min(1, Math.abs(dragOffset) / 160)
  const isThrowing = throwDirection !== 0
  const cardTransform = isThrowing
    ? `perspective(1200px) translateX(${dragOffset}px) translateY(20px) rotateZ(${throwDirection * 10}deg) rotateY(${throwDirection * 14}deg) scale(0.86)`
    : `perspective(1200px) translateX(${dragOffset}px) translateY(${-Math.abs(dragOffset) * 0.04}px) rotateZ(${dragOffset * 0.035}deg) rotateY(${dragOffset * 0.04}deg)`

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

      {viewMode === 'focused' && activeProject && (
        <div key="view-focused" className="animate-card-spring relative">
          {/* Baralho empilhado com profundidade reativa ao arraste */}
          <div className="relative mx-auto max-w-4xl pb-5">
            {total > 2 && (
              <div
                aria-hidden="true"
                style={{
                  transform: `translateY(${-dragProgress * 6}px) scale(${0.93 + dragProgress * 0.03})`,
                }}
                className="pointer-events-none absolute inset-x-8 top-6 bottom-0 rounded-2xl border border-border/50 bg-[#0d0d14] transition-transform duration-300 ease-out"
              />
            )}
            {total > 1 && (
              <div
                aria-hidden="true"
                style={{
                  transform: `translateY(${-dragProgress * 10}px) scale(${0.965 + dragProgress * 0.035})`,
                }}
                className="pointer-events-none absolute inset-x-4 top-3 bottom-2.5 rounded-2xl border border-border/80 bg-[#11111a] transition-transform duration-300 ease-out"
              />
            )}

            <article
              key={`${activeProject.id}-${deckAnimKey}`}
              tabIndex={0}
              onKeyDown={handleFocusedKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              aria-label={`${activeProject.title}. Arraste para o lado ou use as setas do teclado para alternar entre os projetos.`}
              style={{
                transform: cardTransform,
                opacity: isThrowing ? 0 : 1,
              }}
              className={`animate-card-spring relative touch-pan-y select-none overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] will-change-transform sm:p-8 ${
                isDraggingCard
                  ? 'cursor-grabbing border-accent/80 shadow-[0_30px_70px_rgba(124,108,246,0.22)] transition-none'
                  : isThrowing
                    ? 'transition-all duration-240 ease-out'
                    : 'cursor-grab transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent/50'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_at_bottom,rgba(124,108,246,0.18)_0%,transparent_70%)]"
              />

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg/80">
                    <ProjectIcon type={activeProject.iconType} />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-text sm:text-2xl">
                    {activeProject.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    <span className="font-medium text-text">O que é: </span>
                    {activeProject.whatItIs}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    <span className="font-medium text-text">
                      {activeProject.roleLabel}:{' '}
                    </span>
                    {activeProject.contribution}
                  </p>

                  <ul
                    aria-label={`Tecnologias usadas em ${activeProject.title}`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {activeProject.technologies.map((tech) => (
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
                  <ProjectPreview project={activeProject} />
                </div>
              </div>
            </article>
          </div>
        </div>
      )}

      {viewMode === 'grid' && (
        <ul key="view-grid" className="grid gap-6 md:grid-cols-2">
          {orderedProjects.map((project, index) => {
            const isBeingDragged = draggedGridIndex === index
            const isDropTarget =
              dragOverGridIndex === index && draggedGridIndex !== index

            return (
              <li
                key={project.id}
                draggable
                style={{ animationDelay: `${index * 80}ms` }}
                onDragStart={() => setDraggedGridIndex(index)}
                onDragOver={(e) => {
                  e.preventDefault()
                  if (dragOverGridIndex !== index) {
                    setDragOverGridIndex(index)
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault()
                  moveGridItem(draggedGridIndex, index)
                  setDraggedGridIndex(null)
                  setDragOverGridIndex(null)
                }}
                onDragEnd={() => {
                  setDraggedGridIndex(null)
                  setDragOverGridIndex(null)
                }}
                className={`animate-card-spring transition-all duration-300 ${
                  isBeingDragged ? 'scale-[0.97] opacity-55' : 'opacity-100'
                }`}
              >
                <article
                  className={`relative flex h-full cursor-grab flex-col justify-between overflow-hidden rounded-2xl border bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(124,108,246,0.16)] active:cursor-grabbing ${
                    isDropTarget
                      ? 'scale-[1.01] border-accent ring-2 ring-accent/35'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(ellipse_at_bottom,rgba(124,108,246,0.16)_0%,transparent_70%)]"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg/80">
                        <ProjectIcon type={project.iconType} />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setFocusedIndex(index)
                            setViewMode('focused')
                          }}
                          className="rounded-md border border-border bg-bg/80 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/60 hover:text-text"
                        >
                          Focar
                        </button>
                        <span
                          className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-bg/60 px-2 py-1 font-mono text-[11px] text-muted"
                          title="Arraste para reordenar"
                        >
                          <GripIcon />
                          {formatNum(index + 1)}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-text">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      <span className="font-medium text-text">O que é: </span>
                      {project.whatItIs}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      <span className="font-medium text-text">
                        {project.roleLabel}:{' '}
                      </span>
                      {project.contribution}
                    </p>

                    <ul
                      aria-label={`Tecnologias usadas em ${project.title}`}
                      className="mt-4 flex flex-wrap gap-2"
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

                  <div className="relative mt-6">
                    <ProjectPreview project={project} />
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      )}

      {/* Rodapé minimalista no canto inferior direito igual ao frame de referência */}
      <div className="mt-6 flex items-center justify-end gap-4">
        <span className="font-mono text-xs tracking-wider text-muted">
          <span className="text-text">{formatNum(safeFocusedIndex + 1)}</span> |{' '}
          {formatNum(total)}
        </span>

        <div
          role="group"
          aria-label="Alternar layout dos projetos"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === 'focused'}
            aria-label="Visualização focada"
            title="Visualização focada"
            onClick={() => setViewMode('focused')}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
              viewMode === 'focused'
                ? 'bg-text text-bg'
                : 'text-muted hover:text-text'
            }`}
          >
            <StackViewIcon />
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'grid'}
            aria-label="Visualização em grade"
            title="Visualização em grade"
            onClick={() => setViewMode('grid')}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
              viewMode === 'grid'
                ? 'bg-text text-bg'
                : 'text-muted hover:text-text'
            }`}
          >
            <GridViewIcon />
          </button>
        </div>
      </div>
    </section>
  )
}
