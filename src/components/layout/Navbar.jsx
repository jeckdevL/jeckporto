import { useEffect, useState } from "react"
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react"
import { Menu, X, Gamepad2, Volume2, VolumeX, Sun, Moon } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { portfolioAudio } from "../../lib/portfolioAudio"
import { useTheme } from "../../context/ThemeContext"

const links = [
  { label: "Home", href: "#home", route: "/" },
  { label: "About", href: "#about", route: "/" },
  { label: "Skills", href: "#skills", route: "/" },
  { label: "Projects", href: "#projects", route: "/" },
  { label: "Initiatives", href: "#initiatives", route: "/" },
  { label: "Contact", href: "#contact", route: "/" },
]

function ThemeToggleButton({ isLight, onToggle }) {
  return (
    <button
      type="button"
      onClick={() => {
        portfolioAudio.click()
        onToggle()
      }}
      onMouseEnter={() => portfolioAudio.hover()}
      aria-label={isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang"}
      title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-semibold tracking-wider uppercase transition-all duration-300 active:scale-95 sm:gap-2 sm:px-3 sm:text-[11px] ${
        isLight
          ? "border-slate-300/80 bg-white/80 text-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.06)] hover:border-sky-500/50 hover:text-sky-700"
          : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-cyan-200/40 hover:text-white"
      }`}
    >
      {isLight ? (
        <>
          <Sun size={14} className="text-amber-500" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon size={14} className="text-cyan-200" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  )
}

function SoundToggleButton({ enabled, isLight, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => portfolioAudio.hover()}
      aria-label={enabled ? "Matikan audio" : "Aktifkan audio"}
      title={enabled ? "Audio: ON" : "Audio: OFF"}
      className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-semibold tracking-wider uppercase transition-all duration-300 active:scale-95 sm:gap-2 sm:px-3 sm:text-[11px] ${
        enabled
          ? isLight
            ? "border-sky-500/40 bg-white/80 text-slate-900 shadow-[0_4px_16px_rgba(2,132,199,0.12)] hover:border-sky-600/60"
            : "border-cyan-200/35 bg-white/[0.06] text-white shadow-[0_0_16px_rgba(165,243,252,0.16)] hover:border-cyan-200/60"
          : isLight
            ? "border-slate-300/80 bg-white/60 text-slate-500 hover:border-slate-400 hover:text-slate-900"
            : "border-white/15 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-white"
      }`}
    >
      {enabled ? (
        <>
          <Volume2 size={14} className={isLight ? "text-sky-600" : "text-cyan-200"} />
          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            <span
              className={`sound-bar h-full w-[2px] rounded-full ${isLight ? "bg-sky-600" : "bg-cyan-200"}`}
              style={{ animationDelay: "0ms" }}
            />
            <span
              className={`sound-bar h-full w-[2px] rounded-full ${isLight ? "bg-slate-800" : "bg-white"}`}
              style={{ animationDelay: "180ms" }}
            />
            <span
              className={`sound-bar h-full w-[2px] rounded-full ${isLight ? "bg-sky-600" : "bg-cyan-200"}`}
              style={{ animationDelay: "320ms" }}
            />
          </span>
          <span className="hidden sm:inline">Audio</span>
        </>
      ) : (
        <>
          <VolumeX size={14} />
          <span className="hidden sm:inline">Mute</span>
        </>
      )}
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [soundEnabled, setSoundEnabled] = useState(() => portfolioAudio.isEnabled())
  const { isLight, toggleTheme } = useTheme()
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    return portfolioAudio.subscribe((next) => setSoundEnabled(next))
  }, [])

  useEffect(() => {
    let lastScrollY = window.scrollY || 0

    const onScroll = () => {
      const currentScrollY = window.scrollY || 0
      const delta = currentScrollY - lastScrollY

      setScrolled(currentScrollY > 30)

      if (open || currentScrollY <= 80) {
        setHidden(false)
        lastScrollY = currentScrollY
      } else if (delta > 8) {
        setHidden(true)
        lastScrollY = currentScrollY
      } else if (delta < -8) {
        setHidden(false)
        lastScrollY = currentScrollY
      }
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [open])

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("")
      return
    }

    const sectionIds = ["contact", "initiatives", "projects", "skills", "about", "home"]

    const updateActiveSection = () => {
      const scrollPosition = (window.scrollY || 0) + 140
      const documentHeight = document.documentElement.scrollHeight
      const windowHeight = window.innerHeight

      if (window.scrollY + windowHeight >= documentHeight - 50) {
        setActiveSection("contact")
        return
      }

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.offsetTop
          if (scrollPosition >= top) {
            setActiveSection(id)
            return
          }
        }
      }
      setActiveSection("home")
    }

    updateActiveSection()
    window.addEventListener("scroll", updateActiveSection, { passive: true })
    return () => window.removeEventListener("scroll", updateActiveSection)
  }, [location.pathname])

  const isActive = (link) => {
    if (link.isRoute) {
      return location.pathname === link.route
    }
    if (location.pathname === "/") {
      const targetId = link.href.slice(1)
      return activeSection === targetId
    }
    return false
  }

  const scrollToSection = (id, delay = 0) => {
    window.setTimeout(() => {
      const target = document.getElementById(id)
      if (!target) return
      const top = target.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
      setActiveSection(id)
    }, delay)
  }

  const handleToggleAudio = () => {
    const next = !portfolioAudio.isEnabled()
    portfolioAudio.setEnabled(next)
    if (portfolioAudio.getTracks().length > 0) {
      portfolioAudio.setBgmEnabled(next)
    }
  }

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: hidden ? "-100%" : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? isLight
            ? "border-b border-slate-200/80 bg-[#f6f7f9]/85 shadow-sm backdrop-blur-md"
            : "glass shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-5 md:h-20 md:px-8">
        <Link
          to="/"
          onClick={() => {
            portfolioAudio.click()
            setOpen(false)
          }}
          onMouseEnter={() => portfolioAudio.hover()}
          className="flex items-center gap-2.5 sm:gap-3"
        >
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-lg border sm:h-10 sm:w-10 ${
              isLight
                ? "border-slate-300/80 bg-white shadow-xs"
                : "border-white/15 bg-white/5 shadow-[0_0_18px_rgba(255,255,255,0.08)]"
            }`}
          >
            <img
              src="/logo.png"
              alt="jeckdevl logo"
              className="h-8 w-8 object-contain sm:h-9 sm:w-9"
              onError={(event) => {
                event.currentTarget.style.display = "none"
                event.currentTarget.parentElement.textContent = "J"
              }}
            />
          </div>
          <span
            className={`font-display text-lg font-bold sm:text-xl ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            jeckdevl<span className={isLight ? "text-sky-600" : "text-accent"}>.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:gap-7 md:flex">
          {links.map((link) => {
            const active = isActive(link)

            if (link.isRoute) {
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onMouseEnter={() => portfolioAudio.hover()}
                  onClick={() => portfolioAudio.click()}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    active
                      ? isLight
                        ? "text-sky-600"
                        : "text-accent"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-slate-300 hover:text-accent"
                  }`}
                >
                  {link.label === "Games" && <Gamepad2 size={16} />}
                  {link.label}
                </Link>
              )
            }

            return (
              <Link
                key={link.href}
                to={location.pathname === "/" ? link.href : `/${link.href}`}
                onMouseEnter={() => portfolioAudio.hover()}
                onClick={(event) => {
                  portfolioAudio.click()
                  if (location.pathname === "/") event.preventDefault()
                  scrollToSection(link.href.slice(1))
                }}
                className={`relative text-sm font-medium transition-colors ${
                  active
                    ? isLight
                      ? "text-slate-950"
                      : "text-white"
                    : isLight
                      ? "text-slate-500 hover:text-slate-900"
                      : "text-slate-400 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className={`absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full ${
                      isLight
                        ? "bg-sky-600 shadow-[0_0_8px_rgba(2,132,199,0.35)]"
                        : "bg-cyan-200 shadow-[0_0_8px_rgba(165,243,252,0.8)]"
                    }`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            )
          })}

          <div className="flex items-center gap-2">
            <ThemeToggleButton isLight={isLight} onToggle={toggleTheme} />
            <SoundToggleButton
              enabled={soundEnabled}
              isLight={isLight}
              onToggle={handleToggleAudio}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden">
          <ThemeToggleButton isLight={isLight} onToggle={toggleTheme} />
          <SoundToggleButton
            enabled={soundEnabled}
            isLight={isLight}
            onToggle={handleToggleAudio}
          />
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => {
              portfolioAudio.click()
              setOpen(!open)
            }}
            className={`rounded-lg p-2 ${
              isLight
                ? "text-slate-900 active:bg-slate-200/70"
                : "text-white active:bg-white/10"
            }`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left ${
          isLight
            ? "bg-gradient-to-r from-slate-300 via-sky-600 to-slate-900"
            : "bg-gradient-to-r from-white/25 via-cyan-200/85 to-white shadow-[0_0_12px_rgba(165,243,252,0.55)]"
        }`}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className={`overflow-hidden border-t md:hidden ${
              isLight
                ? "border-slate-200 bg-[#f6f7f9]/95 backdrop-blur-md"
                : "glass border-white/10"
            }`}
          >
            <div className="flex flex-col gap-1 px-4 py-3 sm:px-5 sm:py-4">
              {links.map((link) => {
                const active = isActive(link)

                if (link.isRoute) {
                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => {
                        portfolioAudio.click()
                        setOpen(false)
                      }}
                      className={`flex items-center gap-2 rounded-lg px-3 py-3 text-sm ${
                        active
                          ? isLight
                            ? "text-sky-600"
                            : "text-accent"
                          : isLight
                            ? "text-slate-700 active:bg-slate-200/60"
                            : "text-slate-200 active:bg-white/10"
                      }`}
                    >
                      {link.label === "Games" && <Gamepad2 size={16} />}
                      {link.label}
                    </Link>
                  )
                }

                return (
                  <Link
                    key={link.href}
                    to={location.pathname === "/" ? link.href : `/${link.href}`}
                    onClick={(event) => {
                      portfolioAudio.click()
                      setOpen(false)
                      if (location.pathname === "/") {
                        event.preventDefault()
                        scrollToSection(link.href.slice(1), 90)
                      }
                    }}
                    className={`rounded-lg px-3 py-3 text-sm transition-colors ${
                      active
                        ? isLight
                          ? "bg-sky-500/10 font-semibold text-sky-700"
                          : "bg-white/[0.08] font-semibold text-cyan-200"
                        : isLight
                          ? "text-slate-700 active:bg-slate-200/60"
                          : "text-slate-200 active:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}