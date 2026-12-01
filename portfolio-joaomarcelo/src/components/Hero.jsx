export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-bg pt-12 sm:pt-16 lg:pt-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
          <span className="rounded-full bg-text px-2 py-0.5 text-[11px] font-semibold text-bg">
            Dev
          </span>
          <span>Osvaldo Cruz, SP</span>
          <span aria-hidden="true">-&gt;</span>
        </div>

        <h1
          id="hero-heading"
          className="mt-6 font-display text-4xl font-semibold tracking-tight text-text sm:text-6xl lg:text-[4rem] lg:leading-[1.08]"
        >
          João Marcelo
          <span className="block text-text/90">Desenvolvedor Web</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Front-end e back-end com React, Tailwind CSS, Node.js e Express.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projetos"
            className="rounded-lg border border-border bg-bg px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-muted hover:bg-surface"
          >
            Ver projetos
          </a>
          <a
            href="#contato"
            className="rounded-lg bg-text px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
          >
            Entrar em contato
          </a>
        </div>
      </div>

      {/* Ilustração vetorial de programação encostando nas bordas laterais, sem corte inferior */}
      <div className="relative mt-10 w-full sm:mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 h-56 bg-[radial-gradient(ellipse_at_center,rgba(249,115,91,0.3)_0%,rgba(124,108,246,0.24)_45%,transparent_75%)] blur-2xl sm:h-72"
        />

        <svg
          viewBox="0 0 1440 480"
          preserveAspectRatio="xMidYMax slice"
          role="img"
          aria-label="Ilustração de programação com emblema de código e janelas de desenvolvimento"
          className="relative block h-64 w-full select-none sm:h-80 lg:h-auto"
        >
          <defs>
            <linearGradient id="heroFlame" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#7c6cf6" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#f9735b" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#fdba74" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="cloudLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#272264" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#09090f" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="cloudRight" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#272264" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#09090f" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="screenSurface" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1c1c2b" />
              <stop offset="100%" stopColor="#0d0d15" />
            </linearGradient>
            <linearGradient id="bottomFade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#09090f" stopOpacity="0" />
              <stop offset="65%" stopColor="#09090f" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#09090f" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Aura estilizada ao fundo remetendo à composição da referência */}
          <path
            d="M415 445 C425 290 500 225 555 258 C572 158 634 126 674 172 C694 86 734 76 756 154 C804 104 866 148 868 242 C924 198 1002 262 1018 445 Z"
            fill="url(#heroFlame)"
            opacity="0.75"
          />

          {/* Nuvens laterais de fundo tocando as bordas da tela */}
          <path
            d="M0 480 L0 175 C72 158 152 188 192 246 C244 218 318 238 354 298 C406 282 464 316 480 374 C512 366 544 388 558 430 L558 480 Z"
            fill="url(#cloudLeft)"
          />
          <path
            d="M1440 480 L1440 170 C1368 154 1288 186 1248 244 C1196 216 1122 236 1086 296 C1034 280 976 314 960 374 C928 366 896 388 882 430 L882 480 Z"
            fill="url(#cloudRight)"
          />

          {/* Sombra projetada da janela completa */}
          <ellipse cx="720" cy="410" rx="260" ry="26" fill="#040407" opacity="0.75" />

          {/* Janela principal de código / terminal (completa, com todas as bordas visíveis) */}
          <rect
            x="485"
            y="142"
            width="470"
            height="262"
            rx="20"
            fill="url(#screenSurface)"
            stroke="#3d3d58"
            strokeWidth="2"
          />
          {/* Barra de título da janela */}
          <path
            d="M485 162 C485 151 494 142 505 142 L935 142 C946 142 955 151 955 162 L955 184 L485 184 Z"
            fill="#212132"
          />
          <circle cx="512" cy="163" r="5" fill="#f9735b" />
          <circle cx="530" cy="163" r="5" fill="#fbbf24" />
          <circle cx="548" cy="163" r="5" fill="#34d399" />
          <rect x="655" y="157" width="130" height="12" rx="6" fill="#2f2f45" />

          {/* Linhas de código estilizadas */}
          <rect x="518" y="208" width="90" height="10" rx="5" fill="#7c6cf6" opacity="0.9" />
          <rect x="618" y="208" width="125" height="10" rx="5" fill="#38bdf8" opacity="0.7" />
          <rect x="538" y="232" width="150" height="10" rx="5" fill="#f4f4f7" opacity="0.25" />
          <rect x="698" y="232" width="85" height="10" rx="5" fill="#f9735b" opacity="0.75" />
          <rect x="538" y="256" width="110" height="10" rx="5" fill="#34d399" opacity="0.6" />
          <rect x="518" y="280" width="70" height="10" rx="5" fill="#7c6cf6" opacity="0.9" />
          <rect x="518" y="314" width="185" height="10" rx="5" fill="#f4f4f7" opacity="0.18" />
          <rect x="518" y="338" width="135" height="10" rx="5" fill="#a1a1b5" opacity="0.3" />

          {/* Barra inferior do editor (garante fechamento visual da janela) */}
          <path
            d="M485 376 L955 376 L955 384 C955 395 946 404 935 404 L505 404 C494 404 485 395 485 384 Z"
            fill="#181826"
          />
          <rect x="512" y="386" width="54" height="8" rx="4" fill="#7c6cf6" opacity="0.75" />
          <rect x="868" y="386" width="60" height="8" rx="4" fill="#34d399" opacity="0.65" />

          {/* Medalhão / logo central de programação </> */}
          <g transform="translate(795 212)">
            <circle cx="65" cy="65" r="64" fill="#13131c" stroke="#7c6cf6" strokeWidth="2.5" />
            <circle cx="65" cy="65" r="52" fill="#1b1b29" stroke="#31314a" strokeWidth="1.5" />
            <path
              d="M46 50 L28 65 L46 80"
              fill="none"
              stroke="#f4f4f7"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M84 50 L102 65 L84 80"
              fill="none"
              stroke="#f4f4f7"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="72"
              y1="44"
              x2="58"
              y2="86"
              stroke="#f9735b"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>

          {/* Tokens flutuantes de código em volta */}
          <g transform="translate(395 212) rotate(-10)">
            <rect width="62" height="36" rx="10" fill="#13131c" stroke="#3b3b54" strokeWidth="1.5" />
            <text
              x="31"
              y="23"
              textAnchor="middle"
              fill="#f4f4f7"
              fontFamily="JetBrains Mono, monospace"
              fontSize="14"
              fontWeight="600"
            >
              {'{ }'}
            </text>
          </g>

          <g transform="translate(992 208) rotate(9)">
            <rect width="66" height="36" rx="10" fill="#13131c" stroke="#3b3b54" strokeWidth="1.5" />
            <text
              x="33"
              y="23"
              textAnchor="middle"
              fill="#f9735b"
              fontFamily="JetBrains Mono, monospace"
              fontSize="14"
              fontWeight="600"
            >
              {'=>'}
            </text>
          </g>

          <g transform="translate(418 320) rotate(7)">
            <rect width="64" height="34" rx="10" fill="#13131c" stroke="#3b3b54" strokeWidth="1.5" />
            <text
              x="32"
              y="22"
              textAnchor="middle"
              fill="#7c6cf6"
              fontFamily="JetBrains Mono, monospace"
              fontSize="13"
              fontWeight="600"
            >
              API
            </text>
          </g>

          <g transform="translate(968 326) rotate(-8)">
            <rect width="64" height="34" rx="10" fill="#13131c" stroke="#3b3b54" strokeWidth="1.5" />
            <text
              x="32"
              y="22"
              textAnchor="middle"
              fill="#38bdf8"
              fontFamily="JetBrains Mono, monospace"
              fontSize="13"
              fontWeight="600"
            >
              PWA
            </text>
          </g>

          {/* Nuvens em primeiro plano na base, integrando o rodapé da arte como na referência */}
          <path
            d="M0 480 L0 350 C70 332 145 348 195 388 C255 366 330 378 378 416 C432 396 495 408 545 438 C600 426 655 442 695 480 Z"
            fill="url(#cloudLeft)"
            opacity="0.88"
          />
          <path
            d="M1440 480 L1440 346 C1370 328 1295 346 1245 386 C1185 364 1110 376 1062 414 C1008 394 945 406 895 436 C840 424 785 440 745 480 Z"
            fill="url(#cloudRight)"
            opacity="0.88"
          />

          {/* Transição suave para o fundo da página sem corte seco */}
          <rect x="0" y="380" width="1440" height="100" fill="url(#bottomFade)" />
        </svg>
      </div>
    </section>
  )
}
