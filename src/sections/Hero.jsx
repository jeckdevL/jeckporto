import { useEffect, useRef } from "react"
import { motion, useReducedMotion } from "motion/react"
import {
  Mail,
  ChevronDown,
  Terminal,
  Code2,
  Shield,
  Layers,
  Database,
  Server,
} from "lucide-react"
import Github from "../components/ui/GithubIcon"
import { profile as fallbackProfile } from "../data/profile"
import { usePortfolio } from "../context/PortfolioContext"
import { useTheme } from "../context/ThemeContext"
import GlowButton from "../components/ui/GlowButton"
import TextScramble from "../components/ui/TextScramble"
import TiltCard from "../components/ui/TiltCard"

const orbitingTools = [
  {
    name: "React & Next.js",
    tag: "Frontend",
    icon: Code2,
    angle: -90,
  },
  {
    name: "Tailwind + Motion",
    tag: "UI / UX",
    icon: Layers,
    angle: -18,
  },
  {
    name: "Node & Python API",
    tag: "Backend",
    icon: Server,
    angle: 54,
  },
  {
    name: "SQL & Supabase",
    tag: "Database",
    icon: Database,
    angle: 126,
  },
  {
    name: "Linux & Security",
    tag: "Systems",
    icon: Shield,
    angle: 198,
  },
]

const ORBIT_DURATION = 42

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const { profile = fallbackProfile } = usePortfolio()
  const { isLight } = useTheme()
  const heroSectionRef = useRef(null)
  const vantaRef = useRef(null)
  const vantaEffectRef = useRef(null)

  useEffect(() => {
    const container = heroSectionRef.current
    const vantaEl = vantaRef.current
    if (!container || !vantaEl || reduceMotion) return

    const isDesktop =
      window.innerWidth >= 768 &&
      (window.matchMedia?.("(pointer: fine)").matches ?? true)
    if (!isDesktop) return

    let cancelled = false
    let inView = true
    let loadedModules = null

    const destroyVanta = () => {
      if (!vantaEffectRef.current) return
      vantaEffectRef.current.destroy()
      vantaEffectRef.current = null
    }

    const initVanta = async () => {
      if (cancelled || !inView || document.hidden) return
      if (vantaEffectRef.current || !vantaRef.current) return

      try {
        if (!loadedModules) {
          const [threeMod, vantaMod] = await Promise.all([
            import("three"),
            import("vanta/dist/vanta.net.min"),
          ])
          loadedModules = {
            THREE: threeMod.default || threeMod,
            NET: vantaMod.default || vantaMod,
          }
        }

        if (cancelled || !inView || document.hidden || !vantaRef.current) return
        if (vantaEffectRef.current) return

        vantaEffectRef.current = loadedModules.NET({
          el: vantaRef.current,
          THREE: loadedModules.THREE,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          color: isLight ? 0x0284c7 : 0x67e8f9,
          backgroundColor: isLight ? 0xf6f7f9 : 0x050505,
          points: 9.0,
          maxDistance: 20.0,
          spacing: 17.0,
          showDots: true,
        })
      } catch {
        // Fallback aman jika WebGL tidak tersedia di browser
      }
    }

    initVanta()

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) {
          initVanta()
        } else {
          destroyVanta()
        }
      },
      { threshold: 0.02 }
    )

    const onVisibilityChange = () => {
      if (document.hidden) {
        destroyVanta()
      } else if (inView) {
        initVanta()
      }
    }

    observer.observe(container)
    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      cancelled = true
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibilityChange)
      destroyVanta()
    }
  }, [reduceMotion, isLight])

  const reveal = (delay = 0) => ({
    initial: false,
    whileInView: undefined,
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  })

  const scrollToIntro = (event) => {
    event.preventDefault()
    const target = document.getElementById("intro")
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 24
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
  }

  return (
    <section
      ref={heroSectionRef}
      id="home"
      className="relative overflow-x-clip bg-transparent"
    >
      {/* Vanta.js NET Canvas Layer with seamless fade into intro (Desktop only) */}
      <div
        aria-hidden="true"
        style={{
          WebkitMaskImage: isLight
            ? "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 48%, rgba(0,0,0,0) 84%)"
            : "linear-gradient(to bottom, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.42) 48%, rgba(0,0,0,0) 84%)",
          maskImage: isLight
            ? "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 48%, rgba(0,0,0,0) 84%)"
            : "linear-gradient(to bottom, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.42) 48%, rgba(0,0,0,0) 84%)",
        }}
        className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[112svh] md:block"
      >
        <div ref={vantaRef} className="h-full w-full" />
      </div>

      {/* Part 1: Above-the-fold Hero */}
      <div className="relative z-10 flex min-h-[100svh] items-center justify-center px-4 py-24 sm:px-5">
        {/* Top HUD Status Pill */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          data-no-cursor
          className={`pointer-events-none absolute top-20 left-1/2 z-20 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full border px-4 py-1.5 text-[9px] font-medium tracking-[0.26em] uppercase backdrop-blur-md sm:top-24 sm:gap-2.5 sm:text-[10px] sm:tracking-[0.32em] ${
            isLight
              ? "border-slate-300/80 bg-white/80 text-slate-700 shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
              : "border-white/[0.12] bg-[#090b0f]/80 text-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              isLight ? "bg-sky-600" : "bg-cyan-300/90"
            }`}
          />
          <span className="truncate">
            <TextScramble
              text={profile.heroStatusText || "System Online · jeckdevl"}
              trigger="mount"
              duration={900}
            />
          </span>
        </motion.div>

        {/* Clean Typography Centerpiece */}
        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center justify-center px-3 text-center sm:px-4">
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className={`mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1 text-[10px] font-medium tracking-[0.34em] uppercase backdrop-blur-sm ${
              isLight
                ? "border-slate-300/80 bg-white/75 text-slate-600"
                : "border-white/[0.12] bg-white/[0.03] text-slate-300"
            }`}
          >
            {profile.heroBadge || "Portfolio & Lab"}
          </motion.span>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            data-no-cursor
            className={`font-display text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl ${
              isLight
                ? "text-slate-950 drop-shadow-[0_4px_18px_rgba(255,255,255,0.9)]"
                : "text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]"
            }`}
          >
            {profile.brandName || "jeckdevl"}
            <span className={isLight ? "text-sky-600" : "text-cyan-200/90"}>.</span>
          </motion.h1>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className={`my-5 h-px w-28 bg-gradient-to-r from-transparent to-transparent sm:w-40 ${
              isLight ? "via-slate-400/50" : "via-white/30"
            }`}
          />

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className={`max-w-xl text-xs leading-relaxed font-normal tracking-[0.24em] uppercase sm:text-sm sm:tracking-[0.3em] ${
              isLight
                ? "text-slate-600 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]"
                : "text-slate-300 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            }`}
          >
            {profile.roles?.join(" · ")}
          </motion.p>
        </div>

        <motion.a
          href="#intro"
          aria-label="Scroll untuk melihat profil"
          onClick={scrollToIntro}
          animate={reduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className={`absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full border px-4 py-2 text-[10px] tracking-[0.24em] uppercase backdrop-blur-md transition-colors sm:bottom-8 ${
            isLight
              ? "border-slate-300/80 bg-white/80 text-slate-700 hover:border-sky-600/40 hover:text-slate-950"
              : "border-white/[0.12] bg-[#090b0f]/75 text-slate-300 hover:border-cyan-200/35 hover:text-white"
          }`}
        >
          Scroll Down{" "}
          <ChevronDown
            size={16}
            className={isLight ? "text-sky-600" : "text-cyan-200/80"}
          />
        </motion.a>
      </div>

      {/* Part 2: Intro & Orbital Core Terminal */}
      <div
        id="intro"
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pt-12 pb-20 sm:px-5 md:gap-14 md:px-8 md:pt-16 md:pb-28 lg:grid-cols-[1.05fr_0.95fr]"
      >
        {/* Kolom Kiri: Teks Utama */}
        <div className="relative z-20">
          <motion.div
            {...reveal(0.08)}
            className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-medium tracking-[0.28em] uppercase ${
              isLight
                ? "border-sky-600/25 bg-sky-500/[0.06] text-sky-700"
                : "border-white/[0.12] bg-white/[0.03] text-cyan-200/85"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isLight ? "bg-sky-600" : "bg-cyan-300/90"
              }`}
            />
            {profile.heroCollabBadge || "Ready to Collaborate"}
          </motion.div>

          <motion.p
            {...reveal(0.15)}
            className={`mb-2 font-display text-lg font-medium sm:text-xl md:mb-3 md:text-2xl ${
              isLight ? "text-slate-700" : "text-slate-300"
            }`}
          >
            {profile.heroGreeting || "Hi, I'm"}
          </motion.p>

          <motion.h2
            {...reveal(0.25)}
            data-no-cursor
            className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-7xl"
          >
            <span
              className={
                isLight
                  ? "block bg-gradient-to-r from-slate-950 via-slate-800 to-sky-700 bg-clip-text text-transparent"
                  : "gradient-text block"
              }
            >
              {profile.name}
            </span>
          </motion.h2>

          <motion.p
            {...reveal(0.4)}
            data-no-cursor
            className={`mt-5 text-sm font-medium tracking-wide sm:text-base md:mt-6 md:text-lg ${
              isLight ? "text-slate-800" : "text-slate-200"
            }`}
          >
            <TextScramble
              text={profile.roles.join(" | ")}
              duration={1050}
              delay={420}
            />
          </motion.p>

          <motion.p
            {...reveal(0.5)}
            className={`mt-4 max-w-lg text-sm leading-8 md:mt-5 md:text-base ${
              isLight ? "text-slate-600" : "text-slate-400"
            }`}
          >
            {profile.description}
          </motion.p>

          <motion.div {...reveal(0.65)} className="mt-7 flex flex-wrap gap-3 md:mt-9 md:gap-4">
            <GlowButton href="#contact" variant="outline">
              <Mail size={18} />
              Hubungi Saya
            </GlowButton>
          </motion.div>

          <motion.div {...reveal(0.8)} className="mt-9 flex flex-wrap items-center gap-4 md:mt-11 md:gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub jeckdevl"
              className={`transition-colors ${
                isLight
                  ? "text-slate-600 hover:text-sky-700"
                  : "text-slate-400 hover:text-cyan-200"
              }`}
            >
              <Github size={22} />
            </a>

            <span
              className={`h-4 w-px ${isLight ? "bg-slate-300" : "bg-white/15"}`}
            />

            <span
              className={`text-xs tracking-[0.22em] uppercase ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}
            >
              {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Kolom Kanan: Compact Core Terminal dikelilingi 5 Orbiting Bubbles */}
        <div className="relative mx-auto flex w-full max-w-xl flex-col items-center justify-center sm:min-h-[450px] sm:py-12">
          {/* Cincin Orbit Halus di Belakang */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute hidden h-[360px] w-[360px] rounded-full border sm:block md:h-[390px] md:w-[390px] ${
              isLight ? "border-slate-300/70" : "border-white/[0.06]"
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute hidden h-[265px] w-[265px] rounded-full border border-dashed sm:block ${
              isLight ? "border-sky-600/20" : "border-cyan-200/[0.09]"
            }`}
          />

          {/* Ambient Glow Pusat */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute h-52 w-52 rounded-full blur-3xl ${
              isLight ? "bg-sky-400/10" : "bg-cyan-400/10"
            }`}
          />

          {/* Compact Core Terminal */}
          <TiltCard
            intensity={7}
            className={`relative z-10 w-full max-w-[335px] overflow-hidden rounded-2xl border transition-colors ${
              isLight
                ? "border-slate-200/90 bg-white/95 shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
                : "border-white/[0.12] bg-[#08090c]/95 shadow-[0_24px_64px_rgba(0,0,0,0.85)]"
            }`}
          >
            <div
              className={`flex items-center justify-between px-4 py-2.5 ${
                isLight ? "bg-slate-100/90" : "bg-white/[0.025]"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isLight ? "bg-slate-400/70" : "bg-white/25"
                  }`}
                />
                <span
                  className={`h-2 w-2 rounded-full ${
                    isLight ? "bg-slate-400/50" : "bg-white/20"
                  }`}
                />
                <span
                  className={`h-2 w-2 rounded-full ${
                    isLight ? "bg-sky-600/80" : "bg-cyan-200/70"
                  }`}
                />
              </div>
              <div
                className={`flex items-center gap-1.5 font-mono text-[10px] ${
                  isLight ? "text-slate-600" : "text-slate-400"
                }`}
              >
                <Terminal
                  size={12}
                  className={isLight ? "text-sky-600" : "text-cyan-200/80"}
                />
                <span>{profile.heroTerminalUser || "jeckdevl@workspace:~"}</span>
              </div>
              <span
                className={`rounded border px-1.5 py-0.5 font-mono text-[8px] font-semibold tracking-wider uppercase ${
                  isLight
                    ? "border-sky-600/25 bg-sky-500/10 text-sky-700"
                    : "border-cyan-200/20 bg-cyan-200/[0.07] text-cyan-200/90"
                }`}
              >
                Core
              </span>
            </div>

            <div
              className={`p-4 font-mono text-[11px] leading-relaxed ${
                isLight ? "text-slate-700" : "text-slate-300"
              }`}
            >
              <p className={isLight ? "text-slate-400" : "text-slate-500"}>
                // stack.core.ts
              </p>
              <p className={`mt-1 ${isLight ? "text-slate-800" : "text-slate-200"}`}>
                <span className={isLight ? "text-sky-700" : "text-cyan-200/90"}>
                  export const
                </span>{" "}
                <span className={isLight ? "text-slate-950 font-semibold" : "text-white"}>
                  jeck
                </span>{" "}
                = {"{"}
              </p>
              <div className="space-y-1 pl-3.5">
                <p>
                  <span className={isLight ? "text-slate-500" : "text-slate-400"}>
                    role:
                  </span>{" "}
                  [
                  <span className={isLight ? "text-sky-700" : "text-cyan-200/90"}>
                    "Full-Stack Web"
                  </span>
                  ,{" "}
                  <span className={isLight ? "text-slate-900" : "text-slate-200"}>
                    "Cybersecurity"
                  </span>
                  ],
                </p>
                <p>
                  <span className={isLight ? "text-slate-500" : "text-slate-400"}>
                    os:
                  </span>{" "}
                  <span className={isLight ? "text-slate-900" : "text-slate-100"}>
                    "{profile.heroTerminalOs || "Kali Linux"}"
                  </span>
                  ,
                </p>
                <p>
                  <span className={isLight ? "text-slate-500" : "text-slate-400"}>
                    status:
                  </span>{" "}
                  <span className={isLight ? "text-sky-700" : "text-cyan-200/90"}>
                    "{profile.heroTerminalStatus || "Open for Projects"}"
                  </span>
                </p>
              </div>
              <p className={isLight ? "text-slate-800" : "text-slate-200"}>{"}"}</p>
            </div>
          </TiltCard>

          {/* Desktop Orbiting Ring (sm+): muter terus mengelilingi Core */}
          <motion.div
            aria-hidden="true"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: ORBIT_DURATION,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center sm:flex"
          >
            {orbitingTools.map((tool) => {
              const Icon = tool.icon
              return (
                <div
                  key={tool.name}
                  style={{
                    transform: `rotate(${tool.angle}deg) translate(190px) rotate(${-tool.angle}deg)`,
                  }}
                  className="absolute flex items-center justify-center"
                >
                  <motion.div
                    animate={reduceMotion ? undefined : { rotate: -360 }}
                    transition={{
                      duration: ORBIT_DURATION,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 whitespace-nowrap backdrop-blur-md transition-colors ${
                      isLight
                        ? "border-slate-200/90 bg-white/90 text-sky-700 shadow-[0_10px_28px_rgba(15,23,42,0.08)]"
                        : "border-white/[0.10] bg-[#090b0f]/90 text-cyan-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        isLight ? "bg-slate-100" : "bg-white/[0.05]"
                      }`}
                    >
                      <Icon size={14} />
                    </span>
                    <div className="leading-tight">
                      <p
                        className={`text-[11px] font-semibold ${
                          isLight ? "text-slate-900" : "text-white"
                        }`}
                      >
                        {tool.name}
                      </p>
                      <p
                        className={`text-[9px] tracking-[0.18em] uppercase ${
                          isLight ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        {tool.tag}
                      </p>
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </motion.div>

          {/* Mobile Grid Fallback (< sm) */}
          <div className="mt-4 grid w-full grid-cols-2 gap-2.5 sm:hidden">
            {orbitingTools.map((tool) => {
              const Icon = tool.icon
              return (
                <div
                  key={tool.name}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 backdrop-blur-md transition-colors ${
                    isLight
                      ? "border-slate-200/90 bg-white/90 text-sky-700 shadow-[0_10px_28px_rgba(15,23,42,0.08)]"
                      : "border-white/[0.10] bg-[#090b0f]/90 text-cyan-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                      isLight ? "bg-slate-100" : "bg-white/[0.05]"
                    }`}
                  >
                    <Icon size={14} />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p
                      className={`truncate text-[11px] font-semibold ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
                    >
                      {tool.name}
                    </p>
                    <p
                      className={`text-[9px] tracking-[0.18em] uppercase ${
                        isLight ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      {tool.tag}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}