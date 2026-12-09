import {
  Database,
  Layers,
  MonitorSmartphone,
  Network,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react"
import { profile as fallbackProfile } from "../data/profile"
import { usePortfolio } from "../context/PortfolioContext"
import { useTheme } from "../context/ThemeContext"
import SectionHeading from "../components/ui/SectionHeading"
import Marquee from "../components/ui/Marquee"
import { StaggerGroup } from "../components/ui/Reveal"
import TiltCard from "../components/ui/TiltCard"
import { staggerItem } from "../lib/animations"

const iconMap = {
  fullstack: Layers,
  frontend: MonitorSmartphone,
  backend: Server,
  database: Database,
  linux_networking: Network,
  cybersecurity: ShieldCheck,
  tools: Wrench,
}

export default function Skills() {
  const { profile = fallbackProfile } = usePortfolio()
  const { isLight } = useTheme()
  const allTech = [
    ...new Set(
      profile.skills.flatMap((group) =>
        group.items.map((item) => item.replace(" (Exploring)", ""))
      )
    ),
  ]

  return (
    <section
      id="skills"
      className="relative overflow-x-clip bg-transparent px-4 py-20 sm:px-5 sm:py-24 md:px-8 md:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title={profile.skillsHeading || "The stack behind the work."}
          description={
            profile.skillsDescription ||
            "Dari pengembangan web full-stack dan basis data hingga administrasi Linux, jaringan, dan keamanan siber."
          }
        />
      </div>

      <StaggerGroup className="relative z-10 mx-auto mt-9 grid w-full max-w-7xl gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {profile.skills.map((group, index) => {
          const Icon = iconMap[group.key] ?? Wrench

          return (
            <TiltCard
              key={group.key}
              variants={staggerItem}
              intensity={7}
              className={`group relative flex min-h-0 flex-col overflow-hidden rounded-2xl border p-5 backdrop-blur-md transition-colors duration-300 md:min-h-[240px] md:p-6 ${
                isLight
                  ? "border-slate-200/90 bg-white/90 shadow-[0_16px_40px_rgba(15,23,42,0.06)] hover:border-sky-600/35 hover:bg-white"
                  : "border-white/[0.10] bg-[#090b0f]/85 shadow-[0_20px_50px_rgba(0,0,0,0.65)] hover:border-cyan-200/30 hover:bg-[#0c0f15]/90"
              }`}
            >
              <div className="tilt-depth-sm flex items-start justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-300 sm:h-11 sm:w-11 ${
                    isLight
                      ? "border-slate-200 bg-slate-100/90 text-slate-700 group-hover:border-sky-600/30 group-hover:bg-sky-500/10 group-hover:text-sky-700"
                      : "border-white/[0.09] bg-white/[0.03] text-slate-300 group-hover:border-cyan-200/30 group-hover:bg-cyan-200/[0.06] group-hover:text-cyan-200"
                  }`}
                >
                  <Icon size={20} />
                </span>
                <span
                  className={`font-display text-xs font-semibold tracking-[0.32em] transition-colors duration-300 ${
                    isLight
                      ? "text-slate-950/[0.14] group-hover:text-sky-600/40"
                      : "text-white/[0.18] group-hover:text-cyan-200/40"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3
                className={`tilt-depth-sm mt-5 font-display text-base font-semibold sm:text-lg ${
                  isLight ? "text-slate-950" : "text-white"
                }`}
              >
                {group.title}
              </h3>

              <ul className="mt-3.5 flex min-h-0 flex-wrap content-start gap-1.5 sm:gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={`rounded-md border px-2.5 py-1 text-xs transition-colors duration-300 sm:py-1.5 ${
                      isLight
                        ? "border-slate-200 bg-slate-100/90 text-slate-700 group-hover:border-sky-600/25 group-hover:text-slate-900"
                        : "border-white/[0.09] bg-black/45 text-slate-300 group-hover:border-cyan-200/20 group-hover:text-slate-200"
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </TiltCard>
          )
        })}
      </StaggerGroup>

      <div className="relative z-10 mt-14 -mx-4 sm:mt-16 sm:-mx-5 md:-mx-8">
        <Marquee items={allTech} />
      </div>
    </section>
  )
}