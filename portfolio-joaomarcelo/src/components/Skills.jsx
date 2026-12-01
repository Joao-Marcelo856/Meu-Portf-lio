import { useEffect, useRef, useState } from 'react'
import { skillGroups } from '../data/portfolio'

const allSkills = skillGroups.flatMap((group) =>
  group.items.map((name) => ({
    name,
    category: group.category,
  })),
)

const techDetails = {
  HTML: {
    tag: 'Estrutura semântica',
    snippet: '<main aria-label="Conteúdo principal">...</main>',
  },
  CSS: {
    tag: 'Layout & responsividade',
    snippet: 'display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));',
  },
  JavaScript: {
    tag: 'Interatividade & DOM',
    snippet: 'const response = await fetch("/api/projetos");',
  },
  React: {
    tag: 'Componentes & estado',
    snippet: 'export function App() { return <Portfolio />; }',
  },
  'Tailwind CSS': {
    tag: 'Estilização utilitária v4',
    snippet: '@theme { --color-bg: #09090f; --color-accent: #7c6cf6; }',
  },
  Vite: {
    tag: 'Bundler rápido',
    snippet: 'vite v8.4.0 -> build concluído em 175ms',
  },
  PWA: {
    tag: 'Instalável no celular',
    snippet: 'manifest.webmanifest + service-worker.js ativos',
  },
  'Node.js': {
    tag: 'Runtime back-end',
    snippet: 'node --watch server.js // servidor ativo',
  },
  Express: {
    tag: 'Rotas & middlewares',
    snippet: 'app.post("/notificacoes", enviarAlerta);',
  },
  'REST APIs': {
    tag: 'Comunicação cliente-servidor',
    snippet: 'GET /api/status -> 200 OK { "ok": true }',
  },
  MySQL: {
    tag: 'Banco de dados relacional',
    snippet: 'SELECT id, nome FROM inscritos ORDER BY criado_em DESC;',
  },
}

function SkillIcon({ name, size = 'h-5 w-5' }) {
  switch (name) {
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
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
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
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
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            fill="#09090F"
            d="M10.7 16.9c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.8v-4.6h1.5v4.6zm3.8 2.1c-1.3 0-2.2-.6-2.7-1.5l1.2-.7c.3.5.7.9 1.5.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.8c-.3-.5-.6-.7-1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 1l.4.2c1.3.5 2 1.1 2 2.4 0 1.3-1.1 2.1-2.5 2.1z"
          />
        </svg>
      )
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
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
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z"
          />
        </svg>
      )
    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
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
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
          <rect x="4" y="2" width="16" height="20" rx="3" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="1.6" />
          <path fill="#38bdf8" d="M13.2 6.5L8.5 13h3.2l-.9 4.5 4.7-6.5h-3.2l.9-4.5z" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
          <path fill="#339933" d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z" />
          <path
            fill="#f4f4f7"
            d="M12 7.2c-2.6 0-4.6 2-4.6 4.8s2 4.8 4.6 4.8c2.2 0 3.7-1.1 4.2-2.8h-2c-.3.7-1.1 1.2-2.2 1.2-1.6 0-2.6-1.2-2.6-3.2s1-3.2 2.6-3.2c1.1 0 1.9.5 2.2 1.2h2c-.5-1.7-2-2.8-4.2-2.8z"
          />
        </svg>
      )
    case 'Express':
      return (
        <svg viewBox="0 0 24 24" className={`${size} shrink-0`} aria-hidden="true">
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
          className={`${size} shrink-0 text-accent`}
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
          className={`${size} shrink-0`}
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

function DottedBackdrop() {
  const glyph = [
    '000110000000011000011000',
    '001100000000110000001100',
    '011000000001100000000110',
    '110000000011000000000011',
    '011000000110000000000110',
    '001100001100000000001100',
    '000110011000000000011000',
  ]

  return (
    <svg
      viewBox="0 0 240 70"
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 w-[82%] max-w-2xl -translate-x-1/2 -translate-y-1/2 opacity-35"
    >
      {glyph.map((row, y) =>
        row.split('').map((cell, x) =>
          cell === '1' ? (
            <circle
              key={`${x}-${y}`}
              cx={x * 10 + 5}
              cy={y * 10 + 5}
              r="3.2"
              fill="#3b3b54"
            />
          ) : null,
        ),
      )}
    </svg>
  )
}

export function Skills() {
  const initialStep = 3 // React em destaque inicial
  const [targetStep, setTargetStep] = useState(initialStep)
  const [motionState, setMotionState] = useState({ step: initialStep, time: 0 })
  const [filterCategory, setFilterCategory] = useState('Todas')

  const physicsRef = useRef({
    pos: initialStep,
    vel: 0,
    target: initialStep,
  })

  const total = allSkills.length
  const activeIndex = ((targetStep % total) + total) % total
  const activeSkill = allSkills[activeIndex]
  const activeMeta = techDetails[activeSkill.name] ?? {
    tag: activeSkill.category,
    snippet: activeSkill.name,
  }

  useEffect(() => {
    physicsRef.current.target = targetStep
  }, [targetStep])

  // Física de mola contínua + flutuação orgânica no anel 3D
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      physicsRef.current.pos = targetStep
      physicsRef.current.vel = 0
      const id = requestAnimationFrame(() =>
        setMotionState({ step: targetStep, time: 0 }),
      )
      return () => cancelAnimationFrame(id)
    }

    let frameId = 0
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000)
      lastTime = now

      const state = physicsRef.current
      // Mola subamortecida suave: aceleração + amortecimento
      const stiffness = 135
      const damping = 16.5
      const force = (state.target - state.pos) * stiffness
      state.vel = (state.vel + force * dt) * Math.exp(-damping * dt)
      state.pos += state.vel * dt

      if (
        Math.abs(state.target - state.pos) < 0.0004 &&
        Math.abs(state.vel) < 0.0004
      ) {
        state.pos = state.target
        state.vel = 0
      }

      setMotionState({ step: state.pos, time: now * 0.001 })
      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [targetStep])

  function selectSkillByIndex(index) {
    let diff = (index - activeIndex + total) % total
    if (diff > total / 2) diff -= total
    setTargetStep((prev) => prev + diff)
  }

  function handleSelectCategory(category) {
    setFilterCategory(category)
    if (category === 'Todas') return
    if (activeSkill.category !== category) {
      const firstIdx = allSkills.findIndex((s) => s.category === category)
      if (firstIdx !== -1) selectSkillByIndex(firstIdx)
    }
  }

  function stepSkill(delta) {
    setTargetStep((prev) => prev + delta)
  }

  const tilt = -0.3
  const { step: animatedStep, time: animTime } = motionState
  const angularVelocity = targetStep - animatedStep

  return (
    <section
      id="habilidades"
      aria-labelledby="habilidades-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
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

        <div
          role="group"
          aria-label="Filtrar por área"
          className="inline-flex w-fit rounded-xl border border-border bg-surface p-1"
        >
          {['Todas', 'Front-end', 'Back-end'].map((tab) => {
            const isActive = filterCategory === tab
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectCategory(tab)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? 'bg-text text-bg'
                    : 'text-muted hover:text-text'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,108,246,0.16)_0%,transparent_70%)]"
        />

        {/* Anel orbital 3D com física de mola e flutuação orgânica */}
        <div className="relative hidden h-[440px] w-full md:block">
          <DottedBackdrop />

          {allSkills.map((skill, index) => {
            const offset = index - animatedStep
            const theta = (offset * 2 * Math.PI) / total + Math.PI / 2
            const rx = 38
            const ry = 30
            const u = rx * Math.cos(theta)
            const v = ry * Math.sin(theta)
            const x = 50 + u * Math.cos(tilt) - v * Math.sin(tilt)
            const y = 50 + u * Math.sin(tilt) + v * Math.cos(tilt)

            const depth = Math.sin(theta)
            const floatY = animTime ? Math.sin(animTime * 1.8 + index * 0.75) * 4.5 : 0
            const dynamicTiltZ = Math.max(-6, Math.min(6, angularVelocity * 4.5))
            const scale = 0.74 + (depth + 1) * 0.175
            const zIndex = Math.round((depth + 1) * 10) + 10
            const isSelected = index === activeIndex
            const dimmedByFilter =
              filterCategory !== 'Todas' && skill.category !== filterCategory
            const opacity = dimmedByFilter
              ? 0.24
              : isSelected
                ? 1
                : 0.58 + (depth + 1) * 0.21
            const tiltY = Math.cos(theta) * -16

            return (
              <button
                key={skill.name}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectSkillByIndex(index)}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  zIndex: isSelected ? 40 : zIndex,
                  opacity,
                  transform: `translate(-50%, calc(-50% + ${floatY}px)) perspective(950px) rotateY(${tiltY}deg) rotateZ(${dynamicTiltZ}deg) scale(${scale})`,
                }}
                className={`group absolute w-36 rounded-xl border p-2.5 text-left will-change-transform transition-colors duration-200 ${
                  isSelected
                    ? 'border-accent bg-[#1b1830] shadow-[0_14px_40px_rgba(124,108,246,0.38)]'
                    : 'border-border bg-bg/95 hover:border-accent/60'
                }`}
              >
                <div className="flex items-center justify-between border-b border-border/70 pb-1.5">
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-warm/80" />
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                  </span>
                  <span className="font-mono text-[9px] uppercase text-muted">
                    {skill.category === 'Front-end' ? 'UI' : 'API'}
                  </span>
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <SkillIcon name={skill.name} size="h-5 w-5" />
                  <span className="truncate font-display text-xs font-semibold text-text">
                    {skill.name}
                  </span>
                </div>

                <div className="mt-2 space-y-1" aria-hidden="true">
                  <div className="h-1 w-4/5 rounded-full bg-white/15" />
                  <div className="h-1 w-1/2 rounded-full bg-accent/40" />
                </div>
              </button>
            )
          })}
        </div>

        {/* Grade responsiva para mobile (< md) */}
        <ul className="relative mt-2 grid grid-cols-2 gap-3 md:hidden">
          {allSkills
            .filter(
              (skill) =>
                filterCategory === 'Todas' || skill.category === filterCategory,
            )
            .map((skill) => {
              const globalIdx = allSkills.findIndex((s) => s.name === skill.name)
              const isSelected = globalIdx === activeIndex
              return (
                <li key={skill.name}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectSkillByIndex(globalIdx)}
                    className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? 'scale-[1.02] border-accent bg-[#1a182b] text-text shadow-[0_8px_24px_rgba(124,108,246,0.25)]'
                        : 'border-border bg-bg/90 text-text/90 hover:border-accent/50'
                    }`}
                  >
                    <SkillIcon name={skill.name} size="h-5 w-5" />
                    <span className="truncate font-mono text-xs font-medium">
                      {skill.name}
                    </span>
                  </button>
                </li>
              )
            })}
        </ul>

        {/* Tela editorial interativa em destaque com transição animada ao trocar */}
        <div className="relative z-20 mt-6 rounded-xl border border-border bg-bg/95 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div
              key={activeSkill.name}
              className="animate-skill-spotlight flex items-center gap-3.5"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface">
                <SkillIcon name={activeSkill.name} size="h-6 w-6" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-text">
                    {activeSkill.name}
                  </h3>
                  <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-accent">
                    {activeSkill.category}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-muted">
                  {activeMeta.tag} —{' '}
                  <span className="text-text/90">{activeMeta.snippet}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepSkill(-1)}
                aria-label="Tecnologia anterior"
                className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-text transition-transform hover:border-accent/60 active:scale-95"
              >
                &lt;- Anterior
              </button>
              <button
                type="button"
                onClick={() => stepSkill(1)}
                aria-label="Próxima tecnologia"
                className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-text transition-transform hover:border-accent/60 active:scale-95"
              >
                Próxima -&gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
