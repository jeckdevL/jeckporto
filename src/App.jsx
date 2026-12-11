import { Suspense, lazy, useEffect, useState } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { PortfolioProvider } from "./context/PortfolioContext"
import { AdminAuthProvider } from "./context/AdminAuthContext"
import { ThemeProvider, useTheme } from "./context/ThemeContext"
import ProtectedRoute from "./components/auth/ProtectedRoute"
import { AnimatePresence, motion } from "motion/react"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import CosmicParticles from "./components/ui/CosmicParticles"
import Home from "./pages/Home"
import { initCursorDraw } from "./lib/cursorDraw"

const Projects = lazy(() => import("./pages/Projects"))
const Login = lazy(() => import("./pages/Login"))
const ResetPassword = lazy(() => import("./pages/ResetPassword"))
const Admin = lazy(() => import("./pages/Admin"))

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center text-xs tracking-widest text-slate-400 uppercase">
      Memuat halaman...
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.location.hash) return
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function GlobalFX() {
  return <CosmicParticles />
}

function AppChrome({ children }) {
  const { pathname } = useLocation()
  const { isLight } = useTheme()
  const isAdminRoute =
    pathname === "/login" || pathname === "/admin" || pathname === "/reset-password"

  return (
    <div
      className={`relative flex min-h-screen flex-col overflow-x-clip transition-colors duration-500 ${
        isLight
          ? "bg-[#f6f7f9] text-slate-900"
          : "bg-background text-text-main"
      }`}
    >
      <GlobalFX />
      {!isAdminRoute && <Navbar />}
      <div className="relative z-10 flex-1">{children}</div>
      {!isAdminRoute && <Footer />}
    </div>
  )
}

function App() {
  const [overdrive, setOverdrive] = useState(false)

  useEffect(() => {
    const hasFinePointer = window.matchMedia?.("(pointer: fine)").matches
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (!hasFinePointer || prefersReduced) return undefined
    return initCursorDraw()
  }, [])

  // Console Easter Egg
  useEffect(() => {
    const styles = [
      "color: #ffffff",
      "background: linear-gradient(90deg, #050505, #1a1a1a)",
      "font-size: 14px",
      "padding: 12px 20px",
      "border: 2px solid #ffffff",
      "border-radius: 8px",
      "font-weight: bold",
    ].join(";")

    const message = `
╔═══════════════════════════════════════════════════╗
║                                                   ║
║   👋 Hey there, curious developer!                ║
║                                                   ║
║   Thanks for checking out my portfolio's code!    ║
║   I see you're a person of culture 🧐             ║
║                                                   ║
║   ⚡ Built with: React 19 + Vite 8 + Tailwind 4    ║
║   ✨ Special feature: Cursor Drawing Animation    ║
║   🎨 Design: Custom dark theme with glassmorphism ║
║                                                   ║
║   Interested in collaboration or just want to     ║
║   chat about tech? Let's connect!                 ║
║                                                   ║
║   🔗 GitHub: github.com/jeckdevl                  ║
║   📧 Email: isman.dzaky14@gmail.com               ║
║                                                   ║
║   "Build. Explore. Innovate." 🚀                  ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
    `

    console.log("%c" + message, styles)

    let konamiCode = []
    const konamiSequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ]

    let overdriveTimer = 0

    const handleKonami = (e) => {
      konamiCode.push(e.key)
      konamiCode = konamiCode.slice(-10)

      if (konamiCode.join(",").toLowerCase() === konamiSequence.join(",").toLowerCase()) {
        setOverdrive(true)

        window.dispatchEvent(
          new CustomEvent("jeckdevl:shockwave", { detail: { mega: true } })
        )
        window.setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("jeckdevl:shockwave", { detail: { mega: true } })
          )
        }, 220)

        document.body.style.animation = "rainbow 2.2s linear"
        if (overdriveTimer) clearTimeout(overdriveTimer)
        overdriveTimer = window.setTimeout(() => {
          document.body.style.animation = ""
          setOverdrive(false)
        }, 2600)
      }
    }

    window.addEventListener("keydown", handleKonami)

    return () => {
      window.removeEventListener("keydown", handleKonami)
      if (overdriveTimer) clearTimeout(overdriveTimer)
    }
  }, [])

  return (
    <BrowserRouter>
      <ThemeProvider>
        <AdminAuthProvider>
          <PortfolioProvider>
            <ScrollToTop />
            <AppChrome>
              <AnimatePresence>
                {overdrive && (
                  <motion.div
                    initial={{ opacity: 0, y: -24, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    className="pointer-events-none fixed top-24 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-cyan-200/60 bg-black/80 px-5 py-2 text-xs font-bold tracking-[0.25em] text-cyan-200 uppercase shadow-[0_0_30px_rgba(165,243,252,0.5)]"
                  >
                    ⚡ Overdrive Mode Activated ⚡
                  </motion.div>
                )}
              </AnimatePresence>

              <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute>
                        <Admin />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </Suspense>
            </AppChrome>
          </PortfolioProvider>
        </AdminAuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App