import { ArrowUp, Heart, Mail } from 'lucide-react'
import { BrandIcon } from './icons'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/portfolioData'

const NAV_LINKS = ['home', 'about', 'experience', 'projects', 'certificates', 'skills', 'contact']

export default function Footer() {
  const { t } = useTheme()

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-border bg-surface backdrop-blur-md">
      <div className="section-shell py-12">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-accent-soft font-serif text-sm font-bold text-accent">
                FA
              </span>
              <span className="font-signature text-4xl leading-none text-text">
                Faiz Al Amirin<span className="text-gold">.</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-text3">{t.footer.tagline}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] text-accent transition-colors hover:text-gold"
            >
              <Mail className="h-3.5 w-3.5" />
              {profile.email}
            </a>
          </div>

          <div>
            <h3 className="font-mono text-[9px] uppercase tracking-[0.2em] text-text3">
              {t.footer.navigation}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
              {NAV_LINKS.map((key) => (
                <a
                  key={key}
                  href={`#${key}`}
                  className="text-[12px] text-text2 transition-colors hover:text-accent"
                >
                  {t.nav[key]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[9px] uppercase tracking-[0.2em] text-text3">
              {t.footer.connect}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { key: 'linkedin', href: profile.linkedin, label: 'LinkedIn' },
                { key: 'instagram', href: profile.instagram, label: 'Instagram' },
                { key: 'tiktok', href: profile.tiktok, label: 'TikTok' },
                { key: 'whatsapp', href: profile.whatsapp, label: 'WhatsApp' },
              ].map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-button h-9 w-9"
                  aria-label={social.label}
                  title={social.label}
                >
                  <BrandIcon name={social.key} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={backToTop}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-surface2 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.13em] text-text2 transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              {t.footer.backToTop}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-text3">
            © {new Date().getFullYear()} Faiz Al Amirin. {t.footer.rights}
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.13em] text-text3">
            {t.footer.built}
            <Heart className="h-3 w-3 fill-accent text-accent" />
          </p>
        </div>
      </div>
    </footer>
  )
}
