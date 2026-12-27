import { motion } from 'framer-motion'
import {
  BadgeCheck,
  BookOpenCheck,
  Calculator,
  Database,
  FileSearch,
  Landmark,
  Languages,
  Palette,
  PenTool,
  Scale,
  Share2,
  ShieldCheck,
  Sigma,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { ToolIcon } from './icons'
import { useTheme } from '../context/ThemeContext'
import { skillCategories } from '../data/portfolioData'

const ICONS = {
  ShieldCheck,
  Scale,
  BookOpenCheck,
  Landmark,
  TrendingUp,
  Calculator,
  BadgeCheck,
  FileSearch,
  Database,
  Palette,
  Share2,
  PenTool,
  Languages,
  Sigma,
}

const CARD_META = {
  risk: {
    icon: ShieldCheck,
    tone: 'accent',
    iconClass: 'bg-accent-soft text-accent border-border-strong',
  },
  data: {
    icon: Database,
    tone: 'gold',
    iconClass: 'bg-gold-soft text-gold border-border-glow',
  },
  creative: {
    icon: Palette,
    tone: 'accent',
    iconClass: 'bg-accent-soft text-accent border-border-strong',
  },
}

function SkillGlyph({ item, className = 'h-4 w-4' }) {
  if (item.tool) return <ToolIcon name={item.tool} className={className} />
  const Icon = ICONS[item.icon] || Sparkles
  return <Icon className={className} />
}

export default function SkillsGrid() {
  const { t } = useTheme()

  return (
    <section id="skills" className="section-pad relative overflow-hidden bg-bg2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/4 h-[360px] w-[360px] rounded-full bg-accent-soft blur-[120px]"
      />
      <div className="section-shell relative">
        <SectionHeading
          label={t.skills.label}
          title={t.skills.title}
          description={t.skills.desc}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const meta = CARD_META[category.id] || CARD_META.risk
            const HeaderIcon = meta.icon
            const copy = t.skills.categories.find((item) => item.id === category.id)

            return (
              <Reveal key={category.id} delay={index * 0.08} className="h-full">
                <div className="glass group flex h-full flex-col overflow-hidden rounded-3xl p-5 transition-all duration-500 hover:-translate-y-1 hover:border-border-strong hover:shadow-panel sm:p-6">
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${meta.iconClass}`}
                    >
                      <HeaderIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-outfit text-[18px] font-semibold leading-tight text-text">
                        {copy?.title}
                      </h3>
                      <div className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.13em] text-text3">
                        {copy?.subtitle}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[13px] leading-relaxed text-text3">{copy?.desc}</p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center gap-2 rounded-xl border border-border bg-surface2 px-2.5 py-2.5 transition-all duration-300 hover:border-border-strong hover:bg-surface3"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                          <SkillGlyph item={item} className="h-[17px] w-[17px]" />
                        </span>
                        <span className="text-[11.5px] font-medium leading-tight text-text2">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="h-1 overflow-hidden rounded-full bg-surface3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 1.1, delay: 0.15 + index * 0.1, ease: 'easeOut' }}
                        className={`h-full rounded-full ${
                          meta.tone === 'gold'
                            ? 'bg-gradient-to-r from-gold to-gold-light'
                            : 'bg-gradient-to-r from-accent-bold to-accent'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <div className="glass flex h-full flex-col rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-strong bg-gold-soft text-gold">
                  <Languages className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-outfit text-lg font-semibold text-text">
                    {t.skills.languageTitle}
                  </h3>
                  <div className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-text3">
                    Fluency & proficiency
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-1 flex-col justify-center gap-6">
                {t.skills.languages.map((language) => (
                  <div key={language.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-text2">{language.name}</span>
                      <span className="rounded-md border border-border bg-surface3 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-text3">
                        {language.level}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${language.value}%` }}
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-accent via-gold to-gold-light"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass h-full rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-strong bg-accent-soft text-accent">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-outfit text-lg font-semibold text-text">
                    {t.skills.softTitle}
                  </h3>
                  <div className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-text3">
                    Interpersonal & leadership
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {t.skills.soft.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface2 px-3.5 py-2 font-mono text-[10px] text-text2 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                  >
                    <span className="h-1 w-1 rounded-full bg-gradient-to-r from-accent to-gold" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
