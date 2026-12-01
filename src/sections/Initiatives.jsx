import { Sparkles } from "lucide-react"
import { profile } from "../data/profile"
import Marquee from "../components/ui/Marquee"
import { Reveal } from "../components/ui/Reveal"
import LaserDivider from "../components/ui/LaserDivider"
import TextScramble from "../components/ui/TextScramble"

export default function Initiatives() {
  const { initiative } = profile

  return (
    <section
      id="initiatives"
      className="relative overflow-hidden bg-[#050505] px-5 py-24 md:px-8 md:py-32"
    >
      <LaserDivider accent="cyan" playSound />

      <div className="relative mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold tracking-[0.35em] text-slate-300 uppercase">
            <Sparkles size={13} className="text-cyan-200" /> 03 — Initiative
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2
            data-no-cursor
            className="mt-7 font-display text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="gradient-text">{initiative.name}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-400 md:text-base">
            {initiative.description}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-10 font-display text-xl font-semibold text-white/90 sm:text-2xl md:text-3xl">
            &ldquo;
            <TextScramble text={initiative.tagline} duration={1100} delay={250} />
            &rdquo;
          </p>
        </Reveal>
      </div>

      <div className="relative mt-16 left-1/2 w-screen -translate-x-1/2">
        <Marquee
          items={["jeckdevl Studio", "We build the new", "We build the bright", "Build · Explore · Innovate"]}
        />
      </div>
    </section>
  )
}
