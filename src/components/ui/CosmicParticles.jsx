import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"
import { Sparkles, SlidersHorizontal, X } from "lucide-react"
import { useTheme } from "../../context/ThemeContext"

const DARK_PARTICLE_COLORS = [
  "255, 255, 255", // Pure white
  "165, 243, 252", // Icy cyan
  "199, 210, 254", // Soft indigo-silver
  "226, 232, 240", // Slate highlight
]

const LIGHT_PARTICLE_COLORS = [
  "2, 132, 199", // Sky 600
  "13, 148, 136", // Teal 600
  "71, 85, 105", // Slate 600
  "14, 165, 233", // Sky 500
]

const AURORA_PRESETS = {
  emerald: {
    label: "Emerald & Cyan",
    dark: {
      c1: "rgba(16, 185, 129, 0.30)",
      c2: "rgba(45, 212, 191, 0.24)",
      c3: "rgba(34, 211, 238, 0.16)",
      glow: "rgba(52, 211, 153, 0.14)",
    },
    light: {
      c1: "rgba(16, 185, 129, 0.22)",
      c2: "rgba(14, 165, 233, 0.20)",
      c3: "rgba(45, 212, 191, 0.15)",
      glow: "rgba(16, 185, 129, 0.12)",
    },
  },
  cyber: {
    label: "Cyber Indigo",
    dark: {
      c1: "rgba(34, 211, 238, 0.30)",
      c2: "rgba(99, 102, 241, 0.24)",
      c3: "rgba(56, 189, 248, 0.18)",
      glow: "rgba(56, 189, 248, 0.14)",
    },
    light: {
      c1: "rgba(2, 132, 199, 0.22)",
      c2: "rgba(99, 102, 241, 0.16)",
      c3: "rgba(14, 165, 233, 0.18)",
      glow: "rgba(14, 165, 233, 0.12)",
    },
  },
  prism: {
    label: "Daylight Prism",
    dark: {
      c1: "rgba(45, 212, 191, 0.24)",
      c2: "rgba(167, 139, 250, 0.20)",
      c3: "rgba(56, 189, 248, 0.20)",
      glow: "rgba(167, 139, 250, 0.12)",
    },
    light: {
      c1: "rgba(56, 189, 248, 0.22)",
      c2: "rgba(45, 212, 191, 0.20)",
      c3: "rgba(129, 140, 248, 0.16)",
      glow: "rgba(56, 189, 248, 0.13)",
    },
  },
}

const SPEED_OPTIONS = [
  { key: "calm", label: "Calm", duration: 26, factor: 1 },
  { key: "flow", label: "Flow", duration: 15, factor: 1.6 },
  { key: "pause", label: "Pause", duration: 0, factor: 0 },
]

const STAR_OPTIONS = [
  { key: "subtle", label: "Subtle" },
  { key: "dense", label: "Dense" },
  { key: "off", label: "Off" },
]

const STORAGE_KEY = "jeckdevl-aurora-fx"

function loadInitialSettings() {
  if (typeof window === "undefined") {
    return { preset: "emerald", speed: "calm", stars: "subtle" }
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { preset: "emerald", speed: "calm", stars: "subtle" }
    const parsed = JSON.parse(raw)
    return {
      preset: AURORA_PRESETS[parsed.preset] ? parsed.preset : "emerald",
      speed: SPEED_OPTIONS.some((s) => s.key === parsed.speed) ? parsed.speed : "calm",
      stars: STAR_OPTIONS.some((s) => s.key === parsed.stars) ? parsed.stars : "subtle",
    }
  } catch {
    return { preset: "emerald", speed: "calm", stars: "subtle" }
  }
}

function createParticle(width, height, palette) {
  const depth = 0.4 + Math.random() * 0.9
  const baseVx = (Math.random() - 0.5) * 0.22 * depth
  const baseVy = (-0.09 - Math.random() * 0.24) * depth
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: baseVx,
    vy: baseVy,
    baseVx,
    baseVy,
    size: (0.75 + Math.random() * 1.35) * (0.7 + depth * 0.3),
    depth,
    alpha: 0.2 + Math.random() * 0.5,
    twinkleSpeed: 0.014 + Math.random() * 0.02,
    phase: Math.random() * Math.PI * 2,
    colorIndex: Math.floor(Math.random() * palette.length),
  }
}

export default function CosmicParticles() {
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { isLight } = useTheme()

  const [settings, setSettings] = useState(loadInitialSettings)
  const [menuOpen, setMenuOpen] = useState(false)

  const settingsRef = useRef(settings)
  const isLightRef = useRef(isLight)
  const wakeLoopRef = useRef(null)

  useEffect(() => {
    settingsRef.current = settings
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Abaikan jika storage diblokir
    }
    wakeLoopRef.current?.()
  }, [settings])

  useEffect(() => {
    isLightRef.current = isLight
    wakeLoopRef.current?.()
  }, [isLight])

  useEffect(() => {
    if (reduceMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    const isCompact = () => width < 768
    let dpr = isCompact() ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
    let rafId = 0
    let isVisible = !document.hidden
    let lastFrameTime = 0

    let particles = []
    const shockwaves = []
    const sparks = []

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      coarse: window.matchMedia?.("(pointer: coarse)").matches ?? false,
    }

    let lastScrollY = window.scrollY || 0

    const getTargetCount = () => {
      const starMode = settingsRef.current.stars
      if (starMode === "off") return 0
      if (starMode === "dense") return isCompact() ? 24 : 90
      return isCompact() ? 12 : 48
    }

    const syncParticleCount = () => {
      const targetCount = getTargetCount()
      const palette = isLightRef.current ? LIGHT_PARTICLE_COLORS : DARK_PARTICLE_COLORS
      if (targetCount === 0) {
        particles = []
        return
      }
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () =>
          createParticle(width, height, palette)
        )
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle(width, height, palette))
        }
      } else if (particles.length > targetCount) {
        particles.length = targetCount
      }
    }

    const ensureLoop = () => {
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(render)
      }
    }

    wakeLoopRef.current = ensureLoop

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = isCompact() ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      syncParticleCount()
      ensureLoop()
    }

    const spawnBurst = (x, y, { mega = false } = {}) => {
      const light = isLightRef.current
      const palette = light ? LIGHT_PARTICLE_COLORS : DARK_PARTICLE_COLORS

      shockwaves.push({
        x,
        y,
        radius: 4,
        maxRadius: mega ? Math.max(width, height) * 0.5 : 88,
        speed: mega ? 10 : 4.4,
        alpha: mega ? 0.8 : 0.45,
        lineWidth: mega ? 2.4 : 1.4,
        color: light ? "2, 132, 199" : mega ? "165, 243, 252" : "255, 255, 255",
      })

      const sparkCount = mega ? 20 : isCompact() ? 5 : 8
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.45
        const speed = (mega ? 3.2 : 1.5) + Math.random() * (mega ? 5.8 : 2.8)
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: (mega ? 1.7 : 1.15) + Math.random() * 1.4,
          alpha: 0.85,
          decay: mega ? 0.018 : 0.032 + Math.random() * 0.015,
          color: palette[i % palette.length],
        })
      }

      ensureLoop()
    }

    const onPointerMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
      if (particles.length > 0) ensureLoop()
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    const onPointerDown = (e) => {
      if (e.target?.closest?.("[data-aurora-hud]")) return
      spawnBurst(e.clientX, e.clientY)
    }

    const onCustomShockwave = (e) => {
      const detail = e?.detail || {}
      const x = typeof detail.x === "number" ? detail.x : width / 2
      const y = typeof detail.y === "number" ? detail.y : height / 2
      spawnBurst(x, y, { mega: Boolean(detail.mega) })
    }

    const onVisibilityChange = () => {
      isVisible = !document.hidden
      if (isVisible) {
        ensureLoop()
      } else if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const render = (now = 0) => {
      rafId = 0
      if (!isVisible) return

      // Cap ~30fps on compact/mobile screens to keep potato phones smooth
      if (isCompact() && now - lastFrameTime < 32) {
        rafId = requestAnimationFrame(render)
        return
      }
      lastFrameTime = now

      syncParticleCount()
      ctx.clearRect(0, 0, width, height)

      const light = isLightRef.current
      const palette = light ? LIGHT_PARTICLE_COLORS : DARK_PARTICLE_COLORS
      const speedConfig =
        SPEED_OPTIONS.find((s) => s.key === settingsRef.current.speed) || SPEED_OPTIONS[0]
      const motionFactor = speedConfig.factor

      const currentScrollY = window.scrollY || 0
      const scrollDelta = currentScrollY - lastScrollY
      lastScrollY = currentScrollY

      const interactionRadius = 145
      const interactionRadiusSq = interactionRadius * interactionRadius

      // Update & draw stars / atmospheric dust
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const colorRgb = palette[p.colorIndex % palette.length]

        if (motionFactor > 0) {
          p.phase += p.twinkleSpeed * Math.max(0.75, motionFactor * 0.85)
        }

        if (scrollDelta !== 0) {
          p.y -= scrollDelta * 0.12 * p.depth
        }

        if (pointer.active && !pointer.coarse) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < interactionRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq)
            const force = (1 - dist / interactionRadius) * 0.4
            p.vx += (dx / dist) * force * 0.35 - (dy / dist) * force * 0.14
            p.vy += (dy / dist) * force * 0.35 + (dx / dist) * force * 0.14
          }
        }

        const targetVx = p.baseVx * motionFactor
        const targetVy = p.baseVy * motionFactor
        p.vx += (targetVx - p.vx) * 0.05
        p.vy += (targetVy - p.vy) * 0.05
        p.x += p.vx
        p.y += p.vy

        if (p.x < -12) p.x = width + 12
        else if (p.x > width + 12) p.x = -12
        if (p.y < -12) p.y = height + 12
        else if (p.y > height + 12) p.y = -12

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase)
        const baseAlpha = light ? p.alpha * 0.72 : p.alpha
        const finalAlpha = Math.max(0.08, baseAlpha * twinkle)

        ctx.fillStyle = `rgba(${colorRgb}, ${finalAlpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw expanding shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i]
        sw.radius += sw.speed
        sw.speed *= 0.96
        const progress = sw.radius / sw.maxRadius
        const currentAlpha = sw.alpha * (1 - progress)

        if (progress >= 1 || currentAlpha <= 0.01) {
          shockwaves.splice(i, 1)
          continue
        }

        ctx.strokeStyle = `rgba(${sw.color}, ${currentAlpha.toFixed(3)})`
        ctx.lineWidth = sw.lineWidth * (1 - progress * 0.5)
        ctx.beginPath()
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Draw burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.94
        s.vy *= 0.94
        s.alpha -= s.decay

        if (s.alpha <= 0.01) {
          sparks.splice(i, 1)
          continue
        }

        ctx.fillStyle = `rgba(${s.color}, ${s.alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
      }

      const hasActiveEffects = particles.length > 0 || shockwaves.length > 0 || sparks.length > 0
      if (hasActiveEffects && motionFactor > 0) {
        rafId = requestAnimationFrame(render)
      } else if (shockwaves.length > 0 || sparks.length > 0) {
        rafId = requestAnimationFrame(render)
      }
    }

    resize()
    window.addEventListener("resize", resize)
    if (!pointer.coarse) {
      window.addEventListener("pointermove", onPointerMove, { passive: true })
      window.addEventListener("pointerleave", onPointerLeave)
    }
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("jeckdevl:shockwave", onCustomShockwave)
    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      wakeLoopRef.current = null
      window.removeEventListener("resize", resize)
      if (!pointer.coarse) {
        window.removeEventListener("pointermove", onPointerMove)
        window.removeEventListener("pointerleave", onPointerLeave)
      }
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("jeckdevl:shockwave", onCustomShockwave)
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [reduceMotion])

  const activePreset = AURORA_PRESETS[settings.preset] || AURORA_PRESETS.emerald
  const colors = isLight ? activePreset.light : activePreset.dark
  const speedConfig =
    SPEED_OPTIONS.find((s) => s.key === settings.speed) || SPEED_OPTIONS[0]
  const isPaused = reduceMotion || speedConfig.duration === 0

  return (
    <>
      <style>{`
        @keyframes jeck-aurora-sweep-1 {
          0%, 100% {
            transform: translate3d(-3%, -2%, 0) rotate(-18deg) skewX(-12deg);
          }
          50% {
            transform: translate3d(4%, 2%, 0) rotate(-15deg) skewX(-8deg);
          }
        }
        @keyframes jeck-aurora-sweep-2 {
          0%, 100% {
            transform: translate3d(3%, 2%, 0) rotate(-21deg) skewX(-9deg);
          }
          50% {
            transform: translate3d(-4%, -2%, 0) rotate(-17deg) skewX(-14deg);
          }
        }
      `}</style>

      {/* Layer 1: Starfield & Interactive Shockwave Canvas */}
      {!reduceMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-no-cursor
          className="pointer-events-none fixed inset-0 z-[1]"
        />
      )}

      {/* Layer 2A: Static Lightweight Aurora for Mobile (<768px, zero blur/animation GPU overhead) */}
      <div
        aria-hidden="true"
        data-no-cursor
        className="pointer-events-none fixed inset-0 z-[2] md:hidden"
        style={{
          background: `
            radial-gradient(ellipse 85% 42% at 50% 0%, ${colors.c1} 0%, ${colors.c2} 42%, transparent 75%),
            radial-gradient(ellipse 75% 24% at 50% 100%, ${colors.glow} 0%, transparent 72%)
          `,
        }}
      />

      {/* Layer 2B: Animated Polar Aurora Curtains for Desktop/Tablet (md+) */}
      <div
        aria-hidden="true"
        data-no-cursor
        className="pointer-events-none fixed inset-0 z-[2] hidden overflow-hidden md:block"
      >
        <div
          className="absolute -top-28 left-1/2 h-[48vh] w-[115vw] -translate-x-1/2 rounded-full blur-[72px] will-change-transform"
          style={{
            background: `radial-gradient(ellipse at center, ${colors.glow} 0%, transparent 72%)`,
          }}
        />

        <div
          className="absolute -top-[14%] -left-[10%] h-[66vh] w-[118vw] blur-[36px] will-change-transform"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${colors.c1} 36%, ${colors.c2} 65%, transparent 100%)`,
            WebkitMaskImage:
              "radial-gradient(ellipse 82% 68% at 52% 45%, rgba(0,0,0,0.92) 15%, rgba(0,0,0,0.3) 62%, transparent 88%)",
            maskImage:
              "radial-gradient(ellipse 82% 68% at 52% 45%, rgba(0,0,0,0.92) 15%, rgba(0,0,0,0.3) 62%, transparent 88%)",
            animation: isPaused
              ? "none"
              : `jeck-aurora-sweep-1 ${speedConfig.duration}s ease-in-out infinite`,
          }}
        >
          <div
            className="h-full w-full opacity-55"
            style={{
              backgroundImage: `repeating-linear-gradient(96deg, transparent 0px, transparent 22px, ${colors.c3} 32px, transparent 48px, ${colors.c1} 64px, transparent 86px)`,
            }}
          />
        </div>

        <div
          className="absolute top-[8%] -right-[12%] h-[58vh] w-[114vw] blur-[42px] will-change-transform"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${colors.c3} 42%, ${colors.c1} 74%, transparent 100%)`,
            WebkitMaskImage:
              "radial-gradient(ellipse 78% 64% at 48% 50%, rgba(0,0,0,0.88) 12%, rgba(0,0,0,0.28) 60%, transparent 86%)",
            maskImage:
              "radial-gradient(ellipse 78% 64% at 48% 50%, rgba(0,0,0,0.88) 12%, rgba(0,0,0,0.28) 60%, transparent 86%)",
            animation: isPaused
              ? "none"
              : `jeck-aurora-sweep-2 ${Math.round(speedConfig.duration * 1.25)}s ease-in-out infinite`,
          }}
        />

        <div
          className="absolute inset-x-0 bottom-0 h-[18vh] blur-[38px]"
          style={{
            background: `linear-gradient(to top, ${colors.glow} 0%, ${colors.c2} 28%, transparent 100%)`,
            opacity: isLight ? 0.5 : 0.65,
          }}
        />
      </div>

      {/* Layer 3: Compact Collapsible Aurora FX Control Menu (Bottom-Right) */}
      <div
        data-aurora-hud
        data-no-cursor
        className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
      >
        {menuOpen && (
          <div
            className={`w-72 rounded-2xl border p-4 backdrop-blur-md transition-colors duration-200 ${
              isLight
                ? "border-slate-200/95 bg-white/95 text-slate-800 shadow-[0_14px_36px_rgba(15,23,42,0.12)]"
                : "border-white/[0.12] bg-[#090b0f]/95 text-slate-200 shadow-[0_16px_40px_rgba(0,0,0,0.75)]"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span
                className={`flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.26em] uppercase ${
                  isLight ? "text-sky-700" : "text-cyan-200/90"
                }`}
              >
                <Sparkles size={12} />
                Aurora Atmosphere
              </span>
              <button
                type="button"
                aria-label="Tutup menu Aurora"
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg p-1 transition-colors ${
                  isLight
                    ? "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    : "text-slate-400 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <X size={14} />
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="text-[10px] font-medium tracking-[0.2em] text-slate-500 uppercase">
                Palette
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {Object.entries(AURORA_PRESETS).map(([key, item]) => {
                  const active = settings.preset === key
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSettings((prev) => ({ ...prev, preset: key }))}
                      className={`flex items-center justify-between rounded-xl border px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                        active
                          ? isLight
                            ? "border-sky-600/40 bg-sky-500/10 text-sky-900"
                            : "border-cyan-200/35 bg-cyan-200/10 text-white"
                          : isLight
                            ? "border-slate-200/80 bg-slate-50/70 text-slate-600 hover:border-slate-300 hover:text-slate-900"
                            : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          active
                            ? isLight
                              ? "bg-sky-600"
                              : "bg-cyan-300"
                            : "bg-transparent"
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-3.5 space-y-1.5">
              <p className="text-[10px] font-medium tracking-[0.2em] text-slate-500 uppercase">
                Motion
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {SPEED_OPTIONS.map((opt) => {
                  const active = settings.speed === opt.key
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setSettings((prev) => ({ ...prev, speed: opt.key }))}
                      className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                        active
                          ? isLight
                            ? "border-sky-600/40 bg-sky-500/10 text-sky-900"
                            : "border-cyan-200/35 bg-cyan-200/10 text-white"
                          : isLight
                            ? "border-slate-200/80 bg-slate-50/70 text-slate-600 hover:text-slate-900"
                            : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-3.5 space-y-1.5">
              <p className="text-[10px] font-medium tracking-[0.2em] text-slate-500 uppercase">
                Stars
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {STAR_OPTIONS.map((opt) => {
                  const active = settings.stars === opt.key
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setSettings((prev) => ({ ...prev, stars: opt.key }))}
                      className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                        active
                          ? isLight
                            ? "border-sky-600/40 bg-sky-500/10 text-sky-900"
                            : "border-cyan-200/35 bg-cyan-200/10 text-white"
                          : isLight
                            ? "border-slate-200/80 bg-slate-50/70 text-slate-600 hover:text-slate-900"
                            : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label="Pengaturan efek Aurora"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-semibold tracking-[0.22em] uppercase backdrop-blur-md transition-colors ${
            isLight
              ? "border-slate-300/90 bg-white/90 text-slate-700 shadow-[0_8px_20px_rgba(15,23,42,0.08)] hover:border-sky-600/45 hover:text-slate-950"
              : "border-white/[0.14] bg-[#090b0f]/90 text-slate-200 shadow-[0_10px_24px_rgba(0,0,0,0.65)] hover:border-cyan-200/40 hover:text-white"
          }`}
        >
          <SlidersHorizontal
            size={13}
            className={isLight ? "text-sky-600" : "text-cyan-200/85"}
          />
          <span>Aurora FX</span>
        </button>
      </div>
    </>
  )
}