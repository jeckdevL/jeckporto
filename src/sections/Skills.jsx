import {
  Database,
  Layers,
  MonitorSmartphone,
  Network,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react"
import { profile } from "../data/profile"
import SectionHeading from "../components/ui/SectionHeading"
import Marquee from "../components/ui/Marquee"
import { StaggerGroup } from "../components/ui/Reveal"
import TiltCard from "../components/ui/TiltCard"
import LaserDivider from "../components/ui/LaserDivider"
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

const allTech = [
  ...new Set(
    profile.skills.flatMap((group) =>
      group.items.map((item) => item.replace(" (Exploring)", ""))
    )
  ),
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#050505] px-5 py-24 md:px-8 md:py-32"
    >
      <LaserDivider accent="cyan" playSound />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="The stack behind the work."
          description="Dari pengembangan web full-stack dan basis data hingga administrasi Linux, jaringan, dan keamanan siber."
        />
      </div>

      <StaggerGroup className="relative mx-auto mt-14 grid w-full max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((group, index) => {
          const Icon = iconMap[group.key] ?? Wrench

          return (
            <TiltCard
              key={group.key}
              variants={staggerItem}
              intensity={10}
              className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-cyan-200/35 hover:bg-white/[0.04]"
            >
              <div className="tilt-depth-sm flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 transition-all duration-300 group-hover:border-cyan-200/40 group-hover:bg-white/[0.08] group-hover:text-white group-hover:shadow-[0_0_20px_rgba(165,243,252,0.25)]">
                  <Icon size={20} />
                </span>
                <span className="font-display text-xs font-semibold tracking-[0.3em] text-white/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="tilt-depth-sm mt-6 font-display text-lg font-semibold text-white">
                {group.title}
              </h3>

              <ul className="mt-4 flex min-h-0 flex-wrap content-start gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-400 transition-colors duration-300 group-hover:border-white/20 group-hover:text-slate-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <span className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan-200/75 via-white/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </TiltCard>
          )
        })}
      </StaggerGroup>

      <div className="relative mt-16 -mx-5 md:-mx-8">
        <Marquee items={allTech} />
      </div>
    </section>
  )
}