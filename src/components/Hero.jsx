import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Download,
  Mail,
  MapPin,
  Sparkles,
  Verified,
} from 'lucide-react'
import { BrandIcon } from './icons'
import { useTheme } from '../context/ThemeContext'
import { useTypewriter } from '../hooks/useTypewriter'
import { profile } from '../data/portfolioData'

const SOCIALS = [
  { key: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  { key: 'instagram', label: 'Instagram', href: profile.instagram },
  { key: 'tiktok', label: 'TikTok', href: profile.tiktok },
  { key: 'whatsapp', label: 'WhatsApp', href: profile.whatsapp },
]

export default function Hero() {
  const { t } = useTheme()
  const typed = useTypewriter(t.hero.roles)
  const reduceMotion = useReducedMotion()
  const cardRef = useRef(null)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 150,
    damping: 20,
  })
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 20,
  })

  const handlePointerMove = (event) => {
    if (reduceMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const parent = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.085, delayChildren: 0.05 },
    },
  }

  const child = reduceMotion
    ? {}
    : {
        hidden: { opacity: 0, y: 26 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
        },
      }

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 lg:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-accent-soft blur-[130px] lg:left-[34%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[6%] h-[340px] w-[340px] rounded-full bg-gold-soft blur-[120px]"
      />

      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <motion.div
          variants={parent}
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? undefined : 'show'}
          className="flex flex-col items-start"
        >
          <motion.div variants={child} className="flex flex-col gap-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-2 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-text2 sm:text-[10px]">
                {t.hero.status}
              </span>
            </div>

            <div className="flex items-center gap-2.5 font-serif text-xl italic text-text2 sm:text-2xl">
              <Sparkles className="h-4 w-4 text-gold" />
              {t.hero.greeting}
            </div>
          </motion.div>

          <motion.div variants={child} className="mt-2">
            <h1 className="font-outfit text-[clamp(3.2rem,9vw,5.9rem)] font-bold leading-[0.98] tracking-[-0.045em] text-text">
              Faiz Al <span className="text-gradient">Amirin</span>
            </h1>
            <div className="mt-5 h-[2px] w-20 rounded-full bg-gradient-to-r from-accent to-gold" />
          </motion.div>

          <motion.p
            variants={child}
            className="mt-5 max-w-2xl font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.18em] text-text3 sm:text-[10.5px]"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.p variants={child} className="mt-5 max-w-xl text-[15px] leading-relaxed text-text2">
            {t.hero.intro}
          </motion.p>

          <motion.div
            variants={child}
            className="mt-5 flex min-h-[30px] flex-wrap items-center gap-x-3 gap-y-1"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text3">
              {t.hero.typingPrefix}
            </span>
            <span className="font-outfit text-sm font-medium text-text sm:text-base">
              {typed}
              <span className="type-cursor" aria-hidden="true" />
            </span>
          </motion.div>

          <motion.div variants={child} className="mt-7 flex w-full flex-wrap items-center gap-3">
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Download className="h-4 w-4" />
              {t.hero.downloadCv}
            </a>
            <a href="#contact" className="btn-outline">
              <Mail className="h-4 w-4" />
              {t.hero.contactMe}
            </a>
            <div className="ml-1 flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-button h-10 w-10"
                  aria-label={social.label}
                  title={social.label}
                >
                  <BrandIcon name={social.key} className="h-[16px] w-[16px]" />
                </a>
              ))}
              <a
                href={`mailto:${profile.email}`}
                className="icon-button h-10 w-10"
                aria-label="Email"
                title="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={child}
            className="mt-8 flex w-full max-w-md items-stretch divide-x divide-border rounded-2xl border border-border bg-surface backdrop-blur-md"
          >
            {t.hero.stats.map((stat, index) => (
              <div key={stat.label} className="flex-1 px-4 py-3 sm:px-5">
                <div
                  className={`font-outfit text-xl font-semibold leading-none sm:text-2xl ${
                    index === 0 ? 'text-accent' : index === 1 ? 'text-gold' : 'text-text'
                  }`}
                >
                  {stat.value}
                </div>
                <div className="mt-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-text3">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={child}
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? undefined : 'show'}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[410px]"
        >
          <div
            ref={cardRef}
            onMouseMove={handlePointerMove}
            onMouseLeave={resetTilt}
            className="relative [perspective:1200px]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2.6rem] bg-gradient-to-br from-accent via-transparent to-gold opacity-25 blur-2xl"
            />
            <motion.div
              style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
              className="relative rounded-[2rem] border border-border-strong bg-surface p-2 shadow-panel"
            >
              <div className="relative overflow-hidden rounded-[1.55rem] bg-bg2">
                <img
                  src={profile.heroPhoto || profile.photo}
                  alt={t.hero.photoAlt}
                  className="aspect-[4/5] w-full object-cover object-[center_18%] saturate-[0.92]"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090e] via-[#09090e]/18 to-transparent" />
                <div className="pointer-events-none absolute inset-0 rounded-[1.55rem] ring-1 ring-inset ring-white/10" />

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/60">
                      Risk · Data · Design
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-white/85">
                      <MapPin className="h-3 w-3 text-gold" />
                      {profile.location}
                    </div>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.15em] text-white/80 backdrop-blur-md">
                    2026
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between px-3 pb-1 pt-3">
                <div>
                  <div className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-text3">
                    Portfolio / Profile
                  </div>
                  <div className="font-outfit text-sm font-semibold text-text">Faiz Al Amirin</div>
                </div>
                <BadgeCheck className="h-5 w-5 text-gold" />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="glass absolute -top-6 -left-4 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-panel sm:-left-6"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold-soft text-gold">
              <Verified className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[8px] uppercase tracking-[0.15em] text-text3">
                {t.hero.badges.bnsp}
              </div>
              <div className="text-xs font-semibold text-text">{t.hero.badges.bnspSub}</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="glass absolute -right-3 top-8 rounded-2xl px-3.5 py-2.5 text-center shadow-panel sm:-right-7"
          >
            <div className="font-mono text-[8px] uppercase tracking-[0.15em] text-text3">
              {t.hero.badges.gpa}
            </div>
            <div className="font-outfit text-sm font-semibold text-accent">{t.hero.badges.gpaSub}</div>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.2em] text-text3 transition-colors hover:text-accent lg:flex"
      >
        {t.hero.scroll}
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-border p-1">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-accent"
          />
        </span>
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  )
}
