import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  Award,
  BadgeCheck,
  Download,
  GraduationCap,
  LockKeyhole,
  Move3d,
  ShieldCheck,
  Sparkles,
  Wifi,
} from 'lucide-react'
import Reveal from './Reveal'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/portfolioData'

export default function AboutLanyard() {
  const { t } = useTheme()
  const reduceMotion = useReducedMotion()
  const stageRef = useRef(null)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 70,
    damping: 13,
    mass: 1.05,
  })
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 70,
    damping: 13,
    mass: 1.05,
  })
  const strapTilt = useSpring(useTransform(pointerX, [-0.5, 0.5], [-2.4, 2.4]), {
    stiffness: 55,
    damping: 12,
    mass: 1.2,
  })

  const idleClock = useMotionValue(0)
  useAnimationFrame((time) => {
    if (!reduceMotion) idleClock.set(time / 1000)
  })
  const idleSwing = useTransform(
    idleClock,
    (seconds) => Math.sin((seconds * Math.PI * 2) / 6.5) * 1.5,
  )
  const strapSway = useTransform(
    [strapTilt, idleSwing],
    ([tilt, swing]) => tilt + swing,
  )
  const cardLag = useTransform(
    idleClock,
    (seconds) => Math.sin((seconds * Math.PI * 2) / 6.5 - 0.7) * 0.5,
  )

  const handleMove = (event) => {
    if (reduceMotion || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section id="about" className="section-pad relative overflow-hidden bg-bg2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-accent-soft blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-gold-soft blur-[130px]"
      />

      <div className="section-shell relative grid gap-16 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-12">
        <Reveal className="order-2 lg:order-1">
          <div
            ref={stageRef}
            onMouseMove={handleMove}
            onMouseLeave={resetTilt}
            className="lanyard-stage relative mx-auto flex min-h-[620px] w-full max-w-[380px] flex-col items-center justify-start sm:min-h-[660px]"
          >
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : { rotate: strapSway, transformOrigin: '50% 0%' }
              }
              className="relative flex w-full flex-col items-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center"
              >
                <svg
                  width="64"
                  height="180"
                  viewBox="0 0 64 180"
                  fill="none"
                  className="lanyard-rope relative z-10"
                >
                  <defs>
                    <linearGradient id="lanyard-strap" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--accent-bold)" />
                      <stop offset="50%" stopColor="var(--accent)" />
                      <stop offset="100%" stopColor="var(--gold)" />
                    </linearGradient>
                    <linearGradient id="lanyard-sheen" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--gold-light)" stopOpacity=".9" />
                      <stop offset="50%" stopColor="#ffffff" stopOpacity=".28" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity=".4" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M25 0h14c.7 52 .3 104-.3 152H25.3C24.7 104 24.3 52 25 0Z"
                    fill="url(#lanyard-strap)"
                  />
                  <path
                    d="M25.6 2c-.4 50-.2 102 .4 146"
                    stroke="url(#lanyard-sheen)"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M38.4 2c.4 50 .2 102-.4 146"
                    stroke="url(#lanyard-sheen)"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M32 10v138"
                    stroke="rgba(255,255,255,.26)"
                    strokeWidth=".8"
                    strokeDasharray="3 5"
                  />
                  <text
                    x="32"
                    y="82"
                    fill="rgba(255,255,255,.72)"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="6.2"
                    letterSpacing="2.4"
                    textAnchor="middle"
                    transform="rotate(-90 32 82)"
                  >
                    
                  </text>

                  <rect x="22.5" y="143" width="19" height="16" rx="4.5" fill="#9c9ab0" />
                  <rect x="27" y="146.5" width="10" height="4" rx="2" fill="#5b596d" />
                  <rect
                    x="25"
                    y="155"
                    width="14"
                    height="16"
                    rx="3.5"
                    fill="url(#lanyard-strap)"
                  />
                  <rect x="28" y="158" width="8" height="10" rx="2" fill="#3d3b4d" opacity=".9" />
                </svg>
              </div>

            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      rotateZ: cardLag,
                      transformPerspective: 1200,
                      transformOrigin: 'top center',
                    }
              }
              className="relative mt-[160px] w-[276px] will-change-transform sm:w-[296px]"
            >
              <div className="id-card-shadow rounded-[27px] bg-gradient-to-br from-gold via-accent to-gold p-[1.5px]">
                <div className="relative overflow-hidden rounded-[25px] bg-bg2 p-3">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-soft via-transparent to-gold-soft" />
                  <div className="relative">
                    <div className="mx-auto mb-3 h-1.5 w-12 rounded-full border border-border-strong bg-bg" />
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-text3">
                        {t.about.idCard.label}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.14em] text-gold">
                        <LockKeyhole className="h-2.5 w-2.5" />
                        UNUGIRI
                      </span>
                    </div>

                    <div className="id-photo relative aspect-[5/6] overflow-hidden rounded-[18px] border border-white/10">
                      <div className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full border border-white/20 bg-black/30 px-2 py-1 backdrop-blur-md">
                        <Wifi className="h-2.5 w-2.5 rotate-90 text-gold-light" />
                        <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/80">
                          Verified
                        </span>
                      </div>
                      <div className="absolute left-2.5 top-2.5 flex h-7 w-6 items-center justify-center rounded-[5px] border border-border-glow bg-gradient-to-br from-gold-light to-gold text-[7px] font-bold text-[#231900]">
                        FA
                      </div>
                      <div className="absolute inset-x-3 bottom-3">
                        <div className="font-outfit text-[19px] font-semibold leading-tight text-white">
                          Faiz Al Amirin
                        </div>
                        <div className="mt-0.5 font-mono text-[7.5px] uppercase tracking-[0.16em] text-white/70">
                          {t.about.idCard.role}
                        </div>
                        <div className="mt-2 inline-flex items-center gap-1 rounded-full border border-border-glow bg-gold-soft px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.13em] text-gold-light backdrop-blur-md">
                          <BadgeCheck className="h-2.5 w-2.5" />
                          BNSP Certified
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-[1fr_auto] items-end gap-3">
                      <div>
                        <div className="flex items-center justify-between border-b border-border pb-1.5">
                          <span className="font-mono text-[6.8px] uppercase tracking-[0.15em] text-text3">
                            Status
                          </span>
                          <span className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.1em] text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {t.about.idCard.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-b border-border py-1.5">
                          <span className="font-mono text-[6.8px] uppercase tracking-[0.15em] text-text3">
                            ID
                          </span>
                          <span className="font-mono text-[7px] tracking-[0.08em] text-text2">
                            FAA-2026-001
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-1.5">
                          <span className="font-mono text-[6.8px] uppercase tracking-[0.15em] text-text3">
                            Valid
                          </span>
                          <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-text2">
                            {t.about.idCard.valid}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <div className="id-qr h-9 w-9 rounded-[3px]" />
                        <div className="id-barcode h-5 w-20 rounded-[2px]" />
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-lg border border-border bg-gold-soft px-2 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="h-3 w-3 text-gold" />
                        <span className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-gold">
                          Risk · Compliance · Data
                        </span>
                      </div>
                      <Sparkles className="h-2.5 w-2.5 text-gold" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="mt-7 flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-text3">
              <Move3d className="h-3.5 w-3.5 text-accent" />
              {t.about.hint}
            </div>
            </motion.div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <div className="section-label">{t.about.label}</div>
            <h2 className="section-title mt-4">
              {t.about.titleA}{' '}
              <span className="font-serif italic text-accent">{t.about.titleAccent}</span>
              {t.about.titleB ? (
                <>
                  ,{' '}
                  <span className="font-serif italic text-gold">{t.about.titleB}</span>
                </>
              ) : null}
            </h2>
            <div className="accent-rule mt-5" />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 space-y-4 text-justify text-[14.5px] leading-[1.8] text-text2">
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3">
              {t.about.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="glass rounded-2xl px-3 py-4 text-center sm:px-4"
                >
                  <div
                    className={`font-outfit text-xl font-semibold leading-none sm:text-2xl ${
                      index === 0 ? 'text-accent' : index === 1 ? 'text-gold' : 'text-text'
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-text2">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-text3">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9">
              <h3 className="flex items-center gap-2.5 font-outfit text-lg font-semibold text-text">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <GraduationCap className="h-4 w-4" />
                </span>
                {t.about.educationTitle}
              </h3>
              <div className="mt-4 space-y-2.5">
                {t.about.education.map((item) => (
                  <div
                    key={item.school}
                    className="glass group flex items-start justify-between gap-4 rounded-2xl px-4 py-3.5 transition-colors hover:border-border-strong"
                  >
                    <div>
                      <div className="text-sm font-semibold text-text">{item.school}</div>
                      <div className="mt-0.5 text-xs text-text3">{item.degree}</div>
                      {item.note ? (
                        <div className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-gold">
                          {item.note}
                        </div>
                      ) : null}
                    </div>
                    <span className="shrink-0 rounded-md border border-border bg-surface3 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.08em] text-text3">
                      {item.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-7">
              <h3 className="flex items-center gap-2.5 font-outfit text-lg font-semibold text-text">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-soft text-gold">
                  <Award className="h-4 w-4" />
                </span>
                {t.about.scholarshipTitle}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {t.about.scholarships.map((scholarship) => (
                  <span
                    key={scholarship}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs text-text2 transition-colors hover:border-border-glow hover:text-gold"
                  >
                    <Award className="h-3.5 w-3.5 text-gold" />
                    {scholarship}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent transition-colors hover:text-gold"
            >
              <Download className="h-3.5 w-3.5" />
              {t.about.cv}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
