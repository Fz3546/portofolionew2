import { motion } from 'framer-motion'
import { ToolIcon } from './icons'
import { useTheme } from '../context/ThemeContext'
import { toolsData } from '../data/portfolioData'

export default function ToolsRibbon() {
  const { t } = useTheme()
  const loop = [...toolsData, ...toolsData]

  return (
    <motion.section
      aria-label={t.hero.toolsLabel}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 border-y border-border bg-bg2"
    >
      <div className="section-shell flex flex-col gap-4 py-5 md:flex-row md:items-center md:gap-8">
        <div className="flex shrink-0 items-center gap-3">
          <span className="h-6 w-[3px] rounded-full bg-gradient-to-b from-accent to-gold" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-text3">
            {t.hero.toolsLabel}
          </span>
        </div>

        <div className="marquee-mask min-w-0 flex-1">
          <div className="marquee-track !gap-0">
            {loop.map((tool, index) => (
              <div
                key={`${tool.name}-${index}`}
                className="mr-3 inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2.5 transition-colors hover:border-border-strong"
              >
                <span className="flex h-5 w-5 items-center justify-center">
                  <ToolIcon name={tool.tool} className="h-5 w-5" />
                </span>
                <span className="whitespace-nowrap text-xs font-medium text-text2">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
