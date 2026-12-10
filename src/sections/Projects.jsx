import { ArrowUpRight } from "lucide-react"
import { usePortfolio } from "../context/PortfolioContext"
import { useTheme } from "../context/ThemeContext"
import SectionHeading from "../components/ui/SectionHeading"
import { StaggerGroup } from "../components/ui/Reveal"
import TiltCard from "../components/ui/TiltCard"
import { staggerItem } from "../lib/animations"

export default function Projects() {
  const { profile, projects = [] } = usePortfolio()
  const { isLight } = useTheme()
  const projectList = projects

  return (
    <section
      id="projects"
      className="relative overflow-x-clip bg-transparent px-4 py-20 sm:px-5 sm:py-24 md:px-8 md:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            index="03"
            eyebrow="Featured Projects"
            title={profile?.projectsHeading || "Things I have built."}
            description={
              profile?.projectsDescription ||
              "Kumpulan karya dari eksperimen AI, platform web, ERP, sampai aplikasi desktop."
            }
          />
          <span
            className={`hidden pb-1 font-display text-xs tracking-[0.32em] uppercase md:block ${
              isLight ? "text-slate-500" : "text-slate-500"
            }`}
          >
            {String(projectList.length).padStart(2, "0")} Projects
          </span>
        </div>

        {projectList.length === 0 ? (
          <p
            className={`mt-9 rounded-2xl border border-dashed p-8 text-center text-sm backdrop-blur-md transition-colors sm:mt-10 sm:p-10 ${
              isLight
                ? "border-slate-300/90 bg-white/85 text-slate-600"
                : "border-white/[0.12] bg-[#090b0f]/75 text-slate-400"
            }`}
          >
            Belum ada project di Supabase.
          </p>
        ) : (
          <StaggerGroup className="mt-9 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectList.map((project, index) => {
              const projectUrl = project.url || project.demo_url || project.live_url || ""
              const displayNumber = project.number || String(index + 1).padStart(2, "0")

              return (
                <TiltCard
                  as="article"
                  key={project.id || project.number || index}
                  variants={staggerItem}
                  intensity={7}
                  className={`group relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border p-5 backdrop-blur-md transition-colors duration-300 md:min-h-[255px] md:p-6 ${
                    isLight
                      ? "border-slate-200/90 bg-white/90 shadow-[0_16px_40px_rgba(15,23,42,0.06)] hover:border-sky-600/35 hover:bg-white"
                      : "border-white/[0.10] bg-[#090b0f]/85 shadow-[0_20px_50px_rgba(0,0,0,0.65)] hover:border-cyan-200/30 hover:bg-[#0c0f15]/90"
                  }`}
                >
                  <div className="tilt-depth-md flex items-start justify-between">
                    <span
                      className={`font-display text-3xl font-extrabold transition-colors duration-300 sm:text-4xl ${
                        isLight
                          ? "text-slate-950/[0.08] group-hover:text-sky-600/35"
                          : "text-white/[0.12] group-hover:text-cyan-200/35"
                      }`}
                    >
                      {displayNumber}
                    </span>

                    {projectUrl ? (
                      <a
                        href={projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Buka ${project.title}`}
                        className={`rounded-lg p-1.5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          isLight
                            ? "text-slate-500 hover:bg-slate-100 hover:text-sky-700 group-hover:text-sky-700"
                            : "text-slate-400 hover:bg-white/[0.06] hover:text-cyan-200 group-hover:text-cyan-200"
                        }`}
                      >
                        <ArrowUpRight size={20} />
                      </a>
                    ) : (
                      <ArrowUpRight
                        size={20}
                        className={`transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          isLight
                            ? "text-slate-400 group-hover:text-sky-700"
                            : "text-slate-600 group-hover:text-cyan-200/80"
                        }`}
                      />
                    )}
                  </div>

                  <h3
                    className={`tilt-depth-sm mt-5 font-display text-lg leading-snug font-semibold sm:text-xl ${
                      isLight ? "text-slate-950" : "text-white"
                    }`}
                  >
                    {projectUrl ? (
                      <a
                        href={projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <p
                    className={`mt-2.5 flex-1 text-sm leading-7 ${
                      isLight ? "text-slate-600" : "text-slate-400"
                    }`}
                  >
                    {project.description}
                  </p>

                  <ul className="tilt-depth-sm mt-5 flex flex-wrap gap-1.5 sm:gap-2">
                    {(project.tech || project.tech_stack || []).map((tech) => (
                      <li
                        key={tech}
                        className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors duration-300 ${
                          isLight
                            ? "border-slate-200 bg-slate-100/90 text-slate-700 group-hover:border-sky-600/25 group-hover:text-slate-900"
                            : "border-white/[0.09] bg-black/45 text-slate-300 group-hover:border-cyan-200/20 group-hover:text-slate-200"
                        }`}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              )
            })}
          </StaggerGroup>
        )}
      </div>
    </section>
  )
}