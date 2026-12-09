import { useRef, useState } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import { portfolioAudio } from "../../lib/portfolioAudio"
import { useTheme } from "../../context/ThemeContext"

const MAGNET_SPRING = { stiffness: 280, damping: 18, mass: 0.4 }

export default function GlowButton({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const { isLight } = useTheme()
  const btnRef = useRef(null)
  const [ripples, setRipples] = useState([])

  const magX = useMotionValue(0)
  const magY = useMotionValue(0)
  const springX = useSpring(magX, MAGNET_SPRING)
  const springY = useSpring(magY, MAGNET_SPRING)

  const isCoarse =
    typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches
  const magneticEnabled = !reduceMotion && !isCoarse

  const isOutline = variant === "outline"

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer select-none"

  const variantStyles = isOutline
    ? isLight
      ? "border border-slate-300 bg-white/85 text-slate-800 shadow-[0_6px_20px_rgba(15,23,42,0.06)] hover:border-sky-600/50 hover:bg-white hover:text-slate-950"
      : "border border-white/30 bg-white/[0.04] text-slate-200 shadow-[0_0_18px_rgba(255,255,255,0.08)] hover:border-white/70 hover:bg-white/10 hover:text-white hover:shadow-[0_0_28px_rgba(165,243,252,0.22)]"
    : isLight
      ? "bg-gradient-to-r from-slate-900 via-slate-800 to-sky-800 text-white shadow-[0_10px_24px_rgba(15,23,42,0.16)] hover:shadow-[0_14px_30px_rgba(2,132,199,0.25)] hover:brightness-105"
      : "bg-gradient-to-r from-white via-zinc-100 to-zinc-300 text-black shadow-[0_0_26px_rgba(255,255,255,0.28)] hover:shadow-[0_0_42px_rgba(165,243,252,0.45)] hover:brightness-110"

  const combinedClassName = `${baseStyles} ${variantStyles} ${className}`

  const handleMouseMove = (e) => {
    if (!magneticEnabled || !btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    magX.set(Math.max(-9, Math.min(9, offsetX * 0.22)))
    magY.set(Math.max(-7, Math.min(7, offsetY * 0.22)))
  }

  const handleMouseEnter = () => {
    portfolioAudio.hover()
  }

  const handleMouseLeave = () => {
    magX.set(0)
    magY.set(0)
  }

  const handlePointerDown = (e) => {
    portfolioAudio.click()
    if (!reduceMotion && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const id = `${Date.now()}-${Math.random()}`
      setRipples((prev) => [...prev.slice(-3), { id, x, y }])
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id))
      }, 600)
    }
  }

  const innerOverlays = (
    <>
      {!reduceMotion && (
        <span
          aria-hidden="true"
          data-no-cursor
          className={`pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-24 bg-gradient-to-r from-transparent to-transparent opacity-0 transition-all duration-700 group-hover:left-[145%] group-hover:opacity-100 ${
            isLight ? "via-white/30" : "via-white/45"
          }`}
        />
      )}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          data-no-cursor
          className="btn-shockwave-ring"
          style={{ left: `${r.x}px`, top: `${r.y}px` }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  )

  const motionProps = {
    ref: btnRef,
    onMouseMove: handleMouseMove,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onPointerDown: handlePointerDown,
    style: magneticEnabled ? { x: springX, y: springY } : undefined,
    whileHover: reduceMotion ? undefined : { scale: 1.035 },
    whileTap: reduceMotion ? undefined : { scale: 0.96 },
    className: combinedClassName,
  }

  if (href) {
    return (
      <motion.a href={href} onClick={onClick} {...motionProps} {...props}>
        {innerOverlays}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" onClick={onClick} {...motionProps} {...props}>
      {innerOverlays}
    </motion.button>
  )
}