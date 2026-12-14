import { useId } from 'react'

/**
 * Compact, brand-inspired SVG marks for the tools used across the portfolio.
 * These are simplified, self-contained marks so no external icon package is needed.
 */
export function ToolIcon({ name, className = 'h-5 w-5' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')

  switch (name) {
    case 'figma':
      return (
        <svg viewBox="0 0 24 36" className={className} aria-hidden="true">
          <path d="M12 0H6a6 6 0 0 0-6 6 6 6 0 0 0 6 6h6V0Z" fill="#F24E1E" />
          <path d="M12 12h6a6 6 0 0 0 6-6 6 6 0 0 0-6-6h-6v12Z" fill="#FF7262" />
          <path d="M12 24H6a6 6 0 0 0-6 6 6 6 0 0 0 6 6c6 0 6-6 6-6v-6Z" fill="#0ACF83" />
          <path d="M0 18a6 6 0 0 0 6 6h6V12H6a6 6 0 0 0-6 6Z" fill="#A259FF" />
          <path d="M12 12v12a6 6 0 0 0 6-6 6 6 0 0 0-6-6Z" fill="#1ABC9C" />
        </svg>
      )
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`canva-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="11" fill={`url(#canva-${uid})`} />
          <path
            d="M15.2 8.2c-1-.8-2.2-1.1-3.4-.9-2.3.4-3.9 2.3-3.9 4.6 0 2.3 1.6 4.2 3.9 4.6 1.2.2 2.4-.1 3.4-.9.6-.4.6-1.2.1-1.7-.4-.4-1.1-.5-1.6-.1-.6.4-1.3.5-2 .4-1.2-.2-2-1.2-2-2.4 0-1.2.8-2.2 2-2.4.7-.1 1.4 0 2 .4.5.3 1.2.3 1.6-.1.5-.5.5-1.3-.1-1.7Z"
            fill="#fff"
          />
        </svg>
      )
    case 'photoshop':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="1.3" y="1.3" width="21.4" height="21.4" rx="4.6" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
          <text x="5.3" y="15.7" fill="#31A8FF" fontFamily="Outfit, Arial, sans-serif" fontSize="10" fontWeight="700">
            Ps
          </text>
        </svg>
      )
    case 'affinity':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`affinity-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00D2FF" />
              <stop offset="50%" stopColor="#9B51E0" />
              <stop offset="100%" stopColor="#F2C94C" />
            </linearGradient>
          </defs>
          <path d="M12 2 1.7 20.5h20.6L12 2Zm0 4.8 6.9 12.3H5.1L12 6.8Z" fill={`url(#affinity-${uid})`} />
          <path d="M12 9.2 16.8 18H7.2L12 9.2Z" fill={`url(#affinity-${uid})`} opacity=".7" />
        </svg>
      )
    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="1.5" y="2.5" width="21" height="19" rx="2.4" fill="#107C41" />
          <path d="M11.3 5.8h8.2v12.4h-8.2V5.8Z" fill="#fff" opacity=".18" />
          <path d="M12.3 7.4h6.2v9.2h-6.2V7.4Z" fill="#fff" opacity=".28" />
          <path d="M2 5.1 9.5 2.8v18.4L2 18.9V5.1Z" fill="#0C5B31" />
          <text x="3.5" y="15.4" fill="#fff" fontFamily="Outfit, Arial, sans-serif" fontSize="10" fontWeight="700">
            X
          </text>
        </svg>
      )
    case 'word':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="1.5" y="2.5" width="21" height="19" rx="2.4" fill="#185ABD" />
          <path d="M11.3 5.8h8.2v12.4h-8.2V5.8Z" fill="#fff" opacity=".18" />
          <path d="M12.3 7.4h6.2v9.2h-6.2V7.4Z" fill="#fff" opacity=".28" />
          <path d="M2 5.1 9.5 2.8v18.4L2 18.9V5.1Z" fill="#104A9E" />
          <text x="2.7" y="15.4" fill="#fff" fontFamily="Outfit, Arial, sans-serif" fontSize="9.5" fontWeight="700">
            W
          </text>
        </svg>
      )
    case 'sheets':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#0F9D58" />
          <rect x="5.7" y="5.7" width="12.6" height="12.6" rx="1" fill="#fff" />
          <path d="M5.7 9.9h12.6M5.7 14.1h12.6M9.9 5.7v12.6" stroke="#0F9D58" strokeWidth="1.15" />
        </svg>
      )
    case 'forms':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#7248B9" />
          <rect x="6.3" y="6.3" width="11.4" height="11.4" rx="1.2" fill="#fff" />
          <path d="M8.4 9.3h7.2M8.4 11.9h7.2M8.4 14.5h4.6" stroke="#7248B9" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 'docs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#4285F4" />
          <rect x="6.3" y="5.4" width="11.4" height="13.2" rx="1.2" fill="#fff" />
          <path d="M8.4 9h7.2M8.4 11.6h7.2M8.4 14.2h5" stroke="#4285F4" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 'notion':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#fff" stroke="#111" strokeWidth="1.6" />
          <path d="M6.3 6.2h2.6l4.9 7.3V6.2h1.9v11.6h-2.4l-5.1-7.6v7.6H6.3V6.2Z" fill="#111" />
        </svg>
      )
    case 'capcut':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="1.8" y="1.8" width="20.4" height="20.4" rx="5.2" fill="#111" />
          <path d="M9.2 7.3 16.4 12l-7.2 4.7V7.3Z" fill="#fff" />
          <circle cx="7" cy="7" r="1.5" fill="#27E1E8" />
          <circle cx="17" cy="17" r="1.5" fill="#FF4D8D" />
        </svg>
      )
    case 'alight':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`alight-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF7A00" />
              <stop offset="55%" stopColor="#FF3D71" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="11" fill={`url(#alight-${uid})`} />
          <path d="M12 5.4 6.9 18.6h2.8l1-2.6h2.6l1 2.6h2.8L12 5.4Zm0 4.3 1.4 3.6h-2.8L12 9.7Z" fill="#fff" />
        </svg>
      )
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#E60023" />
          <path
            d="M12.2 5.3c-3.6 0-5.8 2.4-5.8 5 0 1.2.6 2.7 1.6 3.2.2.1.3 0 .4-.2l.3-1.1c0-.1 0-.2-.1-.3-.3-.4-.6-1.1-.6-1.8 0-2.1 1.6-4.1 4.2-4.1 2.3 0 3.6 1.4 3.6 3.3 0 2.5-1.1 4.6-2.8 4.6-.9 0-1.6-.8-1.4-1.7.3-1.1.8-2.2.8-3 0-.7-.4-1.3-1.2-1.3-.9 0-1.7 1-1.7 2.3 0 .8.3 1.4.3 1.4l-1.1 4.6c-.3 1.4 0 3.1.1 3.2 0 .1.1.1.2 0 .1-.1 1.2-1.5 1.6-2.9l.6-2.1c.3.6 1.2 1.1 2.1 1.1 2.8 0 4.7-2.6 4.7-5.8 0-2.5-2.1-4.4-5-4.4Z"
            fill="#fff"
          />
        </svg>
      )
    case 'lightroom':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="1.3" y="1.3" width="21.4" height="21.4" rx="4.6" fill="#001E36" stroke="#31A8FF" strokeWidth="1.4" />
          <text x="4.5" y="15.4" fill="#31A8FF" fontFamily="Outfit, Arial, sans-serif" fontSize="9" fontWeight="700">
            Lr
          </text>
        </svg>
      )
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`ig-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="50%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#ig-${uid})`} />
          <rect x="6" y="6" width="12" height="12" rx="3.4" fill="none" stroke="#fff" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3" fill="none" stroke="#fff" strokeWidth="1.5" />
          <circle cx="16.4" cy="7.6" r="1" fill="#fff" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3.2" fill="currentColor" />
        </svg>
      )
  }
}

export function BrandIcon({ name, className = 'h-5 w-5' }) {
  switch (name) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.09-1.47-.77-.56-1.44-1.27-1.95-2.1v9.31c.03 1.93-.52 3.86-1.68 5.34-1.4 1.83-3.69 2.92-5.99 2.92-2.3 0-4.59-1.09-5.99-2.92-1.16-1.48-1.71-3.41-1.68-5.34.03-1.93.52-3.86 1.68-5.34 1.4-1.83 3.69-2.92 5.99-2.92.51 0 1.02.05 1.52.15v4.07c-.5-.1-1.01-.15-1.52-.15-1.15 0-2.3.54-3 1.46-.58.74-.86 1.7-.84 2.67.02.97.3 1.93.88 2.67.7.92 1.85 1.46 3 1.46 1.15 0 2.3-.54 3-1.46.58-.74.86-1.7.84-2.67V0h.04z" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
        </svg>
      )
    default:
      return null
  }
}
