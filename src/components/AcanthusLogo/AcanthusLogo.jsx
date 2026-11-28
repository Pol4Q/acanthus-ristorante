export function AcanthusLogo({
  showText = true,
  variant = 'dark',
  layout = 'horizontal',
  className = '',
}) {
  const titleColor = variant === 'light' ? '#faf8f3' : 'var(--text-ink)';
  const cutoutColor = variant === 'light' ? '#1c1712' : 'var(--bg-marble)';
  const isStacked = layout === 'stacked';

  return (
    <div
      className={`acanthus-logo ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: isStacked ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: isStacked ? 'center' : 'left',
        gap: isStacked ? '0.1rem' : '0.003rem',
      }}
    >
      <svg
        width={isStacked ? '164' : '96'}
        height={isStacked ? '98' : '56'}
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <path
          d="M62 162C42 162 30 149 32 132C34 117 47 109 61 112C70 114 75 123 71 131C68 137 60 138 55 134C52 131 53 126 57 125C54 121 47 122 44 128C41 136 47 146 60 147C76 148 92 135 106 117C93 114 79 117 69 124C74 111 86 102 101 101C86 91 68 89 51 95C66 78 89 73 113 82C106 69 96 60 83 57C101 52 121 57 134 71C141 79 144 89 143 99C152 86 160 71 165 55C161 53 159 49 160 45C161 40 166 37 171 38C176 40 178 45 176 50C174 53 171 55 168 56C164 70 157 84 148 97C169 81 195 70 224 65C220 59 218 52 220 45C226 53 234 58 244 60C267 56 290 42 308 21C311 43 301 65 282 79C292 81 302 79 311 74C300 90 282 99 261 99C249 99 238 96 229 91C214 101 197 109 179 115C197 115 215 111 232 103C219 121 198 132 174 132C163 132 153 129 145 125C131 132 116 138 101 142C118 145 135 144 152 139C136 154 113 163 88 162C79 162 70 162 62 162Z"
          fill="var(--gold-primary)"
        />

        {/* Pequeno broto/esfera junto à voluta da base esquerda */}
        <path
          d="M74 143C80 144 85 142 88 138C90 135 89 131 86 130C83 129 80 131 80 134C80 136 81 137 83 137"
          stroke="var(--gold-primary)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Recortes internos suaves para reproduzir as dobras e nervuras */}
        <path
          d="M66 153C105 149 165 124 286 44"
          stroke={cutoutColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.32"
        />
        <path
          d="M112 104C102 92 88 85 72 83M138 96C131 82 121 71 108 65M188 106C210 97 236 84 264 67"
          stroke={cutoutColor}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.28"
        />
      </svg>

      {showText && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: isStacked ? 'center' : 'flex-start',
            lineHeight: 1.08,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: isStacked ? 'clamp(2.1rem, 4.8vw, 3.25rem)' : '1.35rem',
              letterSpacing: '0.237em',
              color: titleColor,
            }}
          >
            ACANTHUS
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: isStacked ? '0.84rem' : '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--gold-primary)',
              marginTop: isStacked ? '8px' : '2px',
            }}
          >
            Ristorante Classico
          </span>
        </div>
      )}
    </div>
  );
}