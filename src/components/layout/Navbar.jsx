import { useEffect, useState } from "react"
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react"
import { Menu, X, Gamepad2, Volume2, VolumeX } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { portfolioAudio } from "../../lib/portfolioAudio"

const links = [
  { label: "Home", href: "#home", route: "/" },
  { label: "About", href: "#about", route: "/" },
  { label: "Skills", href: "#skills", route: "/" },
  { label: "Contact", href: "#contact", route: "/" },
]

function SoundToggleButton({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => portfolioAudio.hover()}
      aria-label={enabled ? "Matikan efek suara" : "Aktifkan efek suara"}
      title={enabled ? "Sound FX: ON" : "Sound FX: OFF"}
      className={`group flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 ${
        enabled
          ? "border-cyan-200/35 bg-white/[0.06] text-white shadow-[0_0_16px_rgba(165,243,252,0.16)] hover:border-cyan-200/60"
          : "border-white/15 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-white"
      }`}
    >
      {enabled ? (
        <>
          <Volume2 size={14} className="text-cyan-200" />
          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            <span className="sound-bar h-full w-[2px] rounded-full bg-cyan-200" style={{ animationDelay: "0ms" }} />
            <span className="sound-bar h-full w-[2px] rounded-full bg-white" style={{ animationDelay: "180ms" }} />
            <span className="sound-bar h-full w-[2px] rounded-full bg-cyan-200" style={{ animationDelay: "320ms" }} />
          </span>
          <span className="hidden sm:inline">SFX</span>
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

  // Track active section on home page
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("")
      return
    }

    const sectionIds = ["contact", "skills", "about", "home"]

    const updateActiveSection = () => {
      const scrollPosition = (window.scrollY || 0) + 140
      const documentHeight = document.documentElement.scrollHeight
      const windowHeight = window.innerHeight

      // If at bottom of page, activate last section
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

  const scrollToSection = (id) => {
    if (location.pathname === "/") {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
        setActiveSection(id)
      }
    }
  }

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: hidden ? "-100%" : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link
          to="/"
          onClick={() => portfolioAudio.click()}
          onMouseEnter={() => portfolioAudio.hover()}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 shadow-[0_0_18px_rgba(255,255,255,0.08)]">
            <img
              src="/logo.png"
              alt="jeckdevl logo"
              className="h-9 w-9 object-contain"
              onError={(event) => {
                event.currentTarget.style.display = "none"
                event.currentTarget.parentElement.textContent = "J"
              }}
            />
          </div>
          <span className="font-display text-xl font-bold text-white">
            jeckdevl<span className="text-accent">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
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
                    active ? "text-accent" : "text-slate-300 hover:text-accent"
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
                  active ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-cyan-200 shadow-[0_0_8px_rgba(165,243,252,0.8)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            )
          })}

          <SoundToggleButton
            enabled={soundEnabled}
            onToggle={() => portfolioAudio.toggle()}
          />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <SoundToggleButton
            enabled={soundEnabled}
            onToggle={() => portfolioAudio.toggle()}
          />
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => {
              portfolioAudio.click()
              setOpen(!open)
            }}
            className="rounded-lg p-2 text-white"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-gradient-to-r from-white/25 via-cyan-200/85 to-white shadow-[0_0_12px_rgba(165,243,252,0.55)]"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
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
                      className={`flex items-center gap-2 rounded-lg px-3 py-3 text-sm hover:bg-white/10 ${
                        active ? "text-accent" : "text-slate-200"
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
                      if (location.pathname === "/") event.preventDefault()
                      scrollToSection(link.href.slice(1))
                    }}
                    className={`rounded-lg px-3 py-3 text-sm transition-colors hover:bg-white/10 ${
                      active
                        ? "bg-white/[0.08] font-semibold text-cyan-200"
                        : "text-slate-200"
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