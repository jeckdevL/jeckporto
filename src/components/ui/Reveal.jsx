import { motion, useReducedMotion } from "motion/react"
import { EASE } from "../../lib/animations"

export function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={false}
      whileInView={undefined}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerGroup({
  children,
  className = "",
  delay = 0,
  stagger = 0.09,
  amount = 0.15,
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
