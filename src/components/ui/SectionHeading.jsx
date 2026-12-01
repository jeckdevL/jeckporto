import { motion, useReducedMotion } from "motion/react"
import { EASE } from "../../lib/animations"
import TextScramble from "./TextScramble"

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = "",
}) {
  const reduceMotion = useReducedMotion()
  return (
    <div className={className}>
      <motion.div
        initial={false}
        whileInView={undefined}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex items-center gap-3"
      >
        {index && (
          <span className="font-display text-xs font-semibold tracking-[0.3em] text-white/40">
            {index}
          </span>
        )}
        <span className="h-px w-10 bg-gradient-to-r from-cyan-200/60 via-white/50 to-transparent" />
        <TextScramble
          text={eyebrow}
          duration={700}
          delay={80}
          className="text-[11px] font-semibold tracking-[0.35em] text-accent/85 uppercase"
        />
      </motion.div>

      <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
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
          className="mt-5 max-w-xl text-sm leading-8 text-slate-400 md:text-base"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
