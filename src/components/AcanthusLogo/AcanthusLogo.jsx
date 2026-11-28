export function AcanthusLogo({ showText = true, className = '' }) {
  return (
    <div
      className={`acanthus-logo ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.15rem',
      }}
    >
      {/* Folha de acanto reestilizada em vetor limpo */}
      <svg
        width="84"
        height="48"
        viewBox="0 0 220 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        {/* Silhueta principal inspirada na folha de acanto clássica */}
        <path
          d="M28 96C15 96 8 86 11 75C14 65 24 61 33 65C39 68 41 75 37 80C34 84 28 84 26 80C24 77 26 73 29 73C27 69 21 69 19 74C16 80 21 88 30 88C43 88 55 77 65 65C56 64 47 67 42 73C44 63 52 55 63 54C52 48 41 47 29 51C39 40 53 36 68 41C63 33 56 28 48 27C59 23 72 26 80 35C86 42 88 50 86 58C94 49 101 38 103 27C101 26 99 24 99 21C99 17 103 14 107 15C111 16 113 20 111 24C109 27 107 28 106 28C104 41 97 53 88 63C104 51 124 42 146 38C143 34 141 29 142 24C147 30 153 34 161 35C176 31 191 21 203 7C204 22 197 37 184 47C191 48 197 47 203 44C196 54 185 60 172 60C164 60 157 58 151 55C142 61 132 66 121 70C133 70 145 67 156 62C148 73 134 80 118 80C111 80 105 79 100 77C91 81 82 84 73 86C84 88 95 88 106 85C96 95 81 100 66 98C53 96 40 96 28 96Z"
          fill="var(--gold-primary)"
        />
        {/* Nervura central estilizada para dar profundidade clássica */}
        <path
          d="M36 91C74 87 128 65 194 18"
          stroke="var(--bg-marble)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.35rem',
              letterSpacing: '0.14em',
              color: 'var(--text-ink)',
            }}
          >
            ACANTHUS
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'var(--gold-primary)',
              marginTop: '2px',
            }}
          >
            Ristorante Classico
          </span>
        </div>
      )}
    </div>
  );
}