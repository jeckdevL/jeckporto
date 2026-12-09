import { motion, useReducedMotion } from "motion/react"
import { portfolioAudio } from "../../lib/portfolioAudio"
import { EASE } from "../../lib/animations"

export default function LaserDivider({ accent = "cyan", playSound = false }) {
  const reduceMotion = useReducedMotion()

  const glowGradient =
    accent === "indigo"
      ? "from-transparent via-indigo-300/80 to-transparent"
      : "from-transparent via-cyan-200/80 to-transparent"

  return (
    <div
      aria-hidden="true"
      data-no-cursor
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px overflow-hidden"
    >
      {/* Base subtle hairline */}
      <div className="h-px w-full bg-white/10" />

      {!reduceMotion && (
        <>
          {/* Expanding luminous beam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, ease: EASE }}
            onViewportEnter={() => {
              if (playSound) portfolioAudio.laserSweep()
            }}
            className={`h-[1.5px] w-full origin-center bg-gradient-to-r ${glowGradient}`}
          />

          {/* Center ambient highlight */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            whileInView={{ opacity: 0.75, scaleX: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="mx-auto -mt-[1.5px] h-[2px] w-32 bg-white/60"
          />
        </>
      )}
    </div>
  )
}