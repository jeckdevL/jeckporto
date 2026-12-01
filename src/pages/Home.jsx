import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import Hero from "../sections/Hero"
import About from "../sections/About"
import Skills from "../sections/Skills"
import Initiatives from "../sections/Initiatives"
import Contact from "../sections/Contact"
export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" })
  }, [hash])

  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Initiatives />
      <Contact />
    </main>
  )
}
