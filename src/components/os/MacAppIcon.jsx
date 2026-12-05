export default function MacAppIcon({ name, size = 44, className = "" }) {
  const style = { width: size, height: size };

  switch (name) {
    case "finder":
      return (
        <svg viewBox="0 0 64 64" style={style} className={`mac-icon ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="finderBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#66b8ff" />
              <stop offset="100%" stopColor="#1b6ef3" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#finderBg)" />
          <path d="M32 4h14c7.7 0 14 6.3 14 14v28c0 7.7-6.3 14-14 14H32V4Z" fill="#d9ecff" opacity="0.92" />
          <path d="M34 4c-5 12-5 24 0 32h-5c-1.5-8-1.5-20 5-32Z" fill="#185bd8" opacity="0.2" />
          <circle cx="22" cy="24" r="2.6" fill="#0f294d" />
          <circle cx="42" cy="24" r="2.6" fill="#0f294d" />
          <path
            d="M19 40c4 5.5 22 5.5 26 0"
            fill="none"
            stroke="#0f294d"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "folder-code":
      return (
        <svg viewBox="0 0 64 64" style={style} className={`mac-icon ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="folderGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
          </defs>
          <path
            d="M6 16a6 6 0 0 1 6-6h14l5 6h21a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V16Z"
            fill="#4c1d95"
          />
          <rect x="6" y="19" width="52" height="35" rx="6" fill="url(#folderGrad)" />
          <path
            d="m25 32-6 5 6 5M39 32l6 5-6 5M34 30l-4 14"
            fill="none"
            stroke="#fff"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.95"
          />
        </svg>
      );

    case "cpu":
      return (
        <svg viewBox="0 0 64 64" style={style} className={`mac-icon ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="skillsGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#skillsGrad)" />
          <rect x="13" y="15" width="38" height="34" rx="8" fill="#022c22" opacity="0.28" />
          <path
            d="M32 16 48 24 32 32 16 24 32 16Z"
            fill="#ffffff"
            opacity="0.96"
          />
          <path
            d="M16 32l16 8 16-8"
            fill="none"
            stroke="#a7f3d0"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 40l16 8 16-8"
            fill="none"
            stroke="#ecfdf5"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "film":
      return (
        <svg viewBox="0 0 64 64" style={style} className={`mac-icon ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="filmGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#filmGrad)" />
          <rect x="13" y="17" width="38" height="30" rx="5" fill="#fff" opacity="0.16" />
          <path d="M27 24v16l14-8-14-8Z" fill="#fff" />
        </svg>
      );

    case "document":
      return (
        <svg viewBox="0 0 64 64" style={style} className={`mac-icon ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="docGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#docGrad)" />
          <path d="M19 14h18l8 8v28H19V14Z" fill="#fff" opacity="0.95" />
          <path d="M37 14v8h8" fill="#fde68a" />
          <path d="M24 28h16M24 35h16M24 42h11" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case "mail":
      return (
        <svg viewBox="0 0 64 64" style={style} className={`mac-icon ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="mailGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#mailGrad)" />
          <rect x="13" y="19" width="38" height="26" rx="4" fill="#fff" opacity="0.95" />
          <path
            d="m14 21 18 14 18-14"
            fill="none"
            stroke="#0284c7"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "terminal":
      return (
        <svg viewBox="0 0 64 64" style={style} className={`mac-icon ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="termGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#termGrad)" stroke="#475569" strokeWidth="1.5" />
          <path
            d="m18 24 9 8-9 8M31 40h13"
            fill="none"
            stroke="#4ade80"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "settings":
      return (
        <svg viewBox="0 0 64 64" style={style} className={`mac-icon ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="setGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#setGrad)" />
          <circle cx="32" cy="32" r="10" fill="none" stroke="#f8fafc" strokeWidth="4.5" />
          <path
            d="M32 14v5M32 45v5M14 32h5M45 32h5M19.3 19.3l3.5 3.5M41.2 41.2l3.5 3.5M44.7 19.3l-3.5 3.5M22.8 41.2l-3.5 3.5"
            stroke="#f8fafc"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return null;
  }
}
