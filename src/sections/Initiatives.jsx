import { Sparkles } from "lucide-react"
import { usePortfolio } from "../context/PortfolioContext"
import { useTheme } from "../context/ThemeContext"
import Marquee from "../components/ui/Marquee"
import { Reveal } from "../components/ui/Reveal"
import TextScramble from "../components/ui/TextScramble"

const DEFAULT_MARQUEE = [
  "jeckdevl Studio",
  "We build the new",
  "We build the bright",
  "Build · Explore · Innovate",
]

export default function Initiatives() {
  const { profile, initiatives = [] } = usePortfolio()
  const { isLight } = useTheme()
  const initiative = initiatives[0]
  const marqueeItems =
    Array.isArray(profile?.initiativesMarquee) && profile.initiativesMarquee.length > 0
      ? profile.initiativesMarquee
      : DEFAULT_MARQUEE

  return (
    <section
      id="initiatives"
      className="relative overflow-x-clip bg-transparent px-4 py-20 sm:px-5 sm:py-24 md:px-8 md:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        {!initiative ? (
          <p
            className={`rounded-2xl border border-dashed p-8 text-center text-sm backdrop-blur-md transition-colors sm:p-10 ${
              isLight
                ? "border-slate-300/90 bg-white/85 text-slate-600"
                : "border-white/[0.12] bg-[#090b0f]/75 text-slate-400"
            }`}
          >
            Belum ada initiative di Supabase.
          </p>
        ) : (
          <>
            <Reveal>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[10px] font-medium tracking-[0.34em] uppercase backdrop-blur-md transition-colors ${
                  isLight
                    ? "border-slate-200/90 bg-white/85 text-slate-700 shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
                    : "border-white/[0.12] bg-[#090b0f]/80 text-slate-300"
                }`}
              >
                <Sparkles
                  size={13}
                  className={isLight ? "text-sky-600" : "text-cyan-200/80"}
                />{" "}
                04 — Initiative
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                data-no-cursor
                className="mt-5 font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
              >
                <span
                  className={
                    isLight
                      ? "bg-gradient-to-r from-slate-950 via-slate-800 to-sky-700 bg-clip-text text-transparent"
                      : "gradient-text"
                  }
                >
                  {initiative.name}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p
                className={`mx-auto mt-4 max-w-2xl text-sm leading-8 sm:mt-5 sm:text-base ${
                  isLight ? "text-slate-600" : "text-slate-400"
                }`}
              >
                {initiative.description}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <p
                className={`mx-auto mt-7 max-w-3xl font-display text-lg leading-relaxed font-semibold sm:mt-8 sm:text-2xl md:text-3xl ${
                  isLight ? "text-slate-950" : "text-white/95"
                }`}
              >
                “
                <TextScramble text={initiative.tagline} duration={1100} delay={250} />
                ”
              </p>
            </Reveal>
          </>
        )}
      </div>

      <div className="relative z-10 mt-14 -mx-4 sm:mt-16 sm:-mx-5 md:-mx-8">
        <Marquee items={marqueeItems} />
      </div>
    </section>
  )
}