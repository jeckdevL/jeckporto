import { motion, useReducedMotion } from "motion/react"
import { EASE } from "../../lib/animations"
import { useTheme } from "../../context/ThemeContext"
import TextScramble from "./TextScramble"

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = "",
}) {
  const reduceMotion = useReducedMotion()
  const { isLight } = useTheme()

  return (
    <div className={className}>
      <motion.div
        initial={false}
        whileInView={undefined}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex items-center gap-2 sm:gap-2.5"
      >
        {index && (
          <span
            className={`font-display text-[11px] font-semibold tracking-[0.25em] sm:text-xs sm:tracking-[0.3em] ${
              isLight ? "text-slate-500" : "text-white/40"
            }`}
          >
            {index}
          </span>
        )}
        <span
          className={`h-px w-7 bg-gradient-to-r to-transparent sm:w-8 ${
            isLight
              ? "from-sky-600/70 via-slate-400/60"
              : "from-cyan-200/60 via-white/50"
          }`}
        />
        <TextScramble
          text={eyebrow}
          duration={700}
          delay={80}
          className={`text-[10px] font-semibold tracking-[0.28em] uppercase sm:text-[11px] sm:tracking-[0.35em] ${
            isLight ? "text-sky-700" : "text-accent/85"
          }`}
        />
      </motion.div>

      <h2
        className={`mt-2 font-display text-3xl leading-tight font-bold tracking-tight sm:mt-2.5 sm:text-4xl md:text-5xl lg:text-6xl ${
          isLight ? "text-slate-950" : "text-white"
        }`}
      >
        <TextScramble
          as="span"
          text={title}
          duration={950}
          delay={120}
          className="inline-block"
        />
      </h2>

      {description && (
        <motion.p
          initial={false}
          whileInView={undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
          className={`mt-2.5 max-w-xl text-sm leading-relaxed sm:mt-3 md:text-base md:leading-7 ${
            isLight ? "text-slate-600" : "text-slate-400"
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}