import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import Hero from "../sections/Hero"
import About from "../sections/About"
import Skills from "../sections/Skills"
import Projects from "../sections/Projects"
import Initiatives from "../sections/Initiatives"
import Contact from "../sections/Contact"

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = hash.slice(1)
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id)
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
    }, 120)

    return () => window.clearTimeout(timer)
  }, [hash])

  return (
    <main className="relative overflow-x-clip bg-transparent">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Initiatives />
      <Contact />
    </main>
  )
}