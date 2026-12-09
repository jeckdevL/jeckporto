import { ArrowUpRight, GraduationCap, MapPin, Sparkles } from "lucide-react"
import { profile as fallbackProfile } from "../data/profile"
import { usePortfolio } from "../context/PortfolioContext"
import { useTheme } from "../context/ThemeContext"
import SectionHeading from "../components/ui/SectionHeading"
import { Reveal, StaggerGroup } from "../components/ui/Reveal"
import TiltCard from "../components/ui/TiltCard"
import { staggerItem } from "../lib/animations"
import Github from "../components/ui/GithubIcon"

export default function About() {
  const { profile = fallbackProfile } = usePortfolio()
  const { isLight } = useTheme()
  const stats = [
    { value: String(profile.projects.length).padStart(2, "0"), label: "Projects" },
    { value: String(profile.skills.length).padStart(2, "0"), label: "Skill Areas" },
    { value: String(profile.interests.length).padStart(2, "0"), label: "Interests" },
  ]
  const avatarSrc = profile.image || "/profile.jpg"

  const cardSurface = isLight
    ? "border-slate-200/90 bg-white/90 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
    : "border-white/[0.10] bg-[#090b0f]/85 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"

  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-transparent px-4 py-20 sm:px-5 md:px-8 md:py-28"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            index="01"
            eyebrow="About Me"
            title={profile.aboutHeadline || "Meaningful code for real problems."}
          />

          <div className="mt-7 space-y-5">
            {profile.about.map((paragraph, index) => (
              <Reveal key={index} delay={0.12 + index * 0.1}>
                <p
                  className={`max-w-xl text-sm leading-8 md:text-base ${
                    isLight ? "text-slate-600" : "text-slate-400"
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.42} className="mt-9">
            <p
              className={`mb-3.5 text-[11px] font-medium tracking-[0.34em] uppercase ${
                isLight ? "text-slate-500" : "text-slate-500"
              }`}
            >
              Interests
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className={`rounded-full border px-4 py-2 text-xs transition-colors duration-300 ${
                    isLight
                      ? "border-slate-200/90 bg-white/80 text-slate-700 hover:border-sky-600/40 hover:bg-white hover:text-slate-950"
                      : "border-white/[0.09] bg-white/[0.025] text-slate-300 hover:border-cyan-200/35 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {interest}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <StaggerGroup className="flex flex-col gap-6 lg:pt-12" stagger={0.12}>
          {/* Profile Image Card */}
          <TiltCard
            variants={staggerItem}
            intensity={7}
            className={`relative overflow-hidden rounded-2xl border p-6 backdrop-blur-md transition-colors md:p-7 ${cardSurface}`}
          >
            <div className="tilt-depth-sm relative mx-auto h-48 w-48 sm:h-56 sm:w-56">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-1 rounded-full blur-xl ${
                  isLight
                    ? "bg-gradient-to-br from-sky-400/15 via-slate-200/40 to-transparent"
                    : "bg-gradient-to-br from-cyan-200/10 via-white/[0.04] to-transparent"
                }`}
              />
              <img
                src={avatarSrc}
                alt={`${profile.name} (${profile.handle || "jeckdevl"}) profile`}
                className={`relative h-full w-full rounded-full border object-cover object-top ${
                  isLight ? "border-slate-200" : "border-white/[0.14]"
                }`}
              />
            </div>
            <p
              className={`tilt-depth-sm mt-5 text-center font-display text-base font-semibold ${
                isLight ? "text-slate-950" : "text-white"
              }`}
            >
              {profile.name}
            </p>
            <p
              className={`mt-1 text-center text-xs tracking-wide ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}
            >
              {profile.headline}
            </p>
          </TiltCard>

          {/* Stats & Metadata Card */}
          <TiltCard
            variants={staggerItem}
            intensity={7}
            className={`relative rounded-2xl border p-6 backdrop-blur-md transition-colors md:p-7 ${cardSurface}`}
          >
            <div className="tilt-depth-sm grid grid-cols-3 gap-4 pb-2">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className={`font-display text-2xl font-bold md:text-3xl ${
                      isLight ? "text-slate-950" : "text-white"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.24em] text-slate-500 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <dl className="mt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin
                  size={16}
                  className={`mt-1 shrink-0 ${
                    isLight ? "text-sky-600" : "text-cyan-200/75"
                  }`}
                />
                <div>
                  <dt className="text-[10px] font-medium tracking-[0.24em] text-slate-500 uppercase">
                    Location
                  </dt>
                  <dd
                    className={`mt-1 text-sm ${
                      isLight ? "text-slate-700" : "text-slate-300"
                    }`}
                  >
                    {profile.location}
                  </dd>
                </div>
              </div>

              {profile.education && (
                <div className="flex items-start gap-3.5">
                  <GraduationCap
                    size={16}
                    className={`mt-1 shrink-0 ${
                      isLight ? "text-sky-600" : "text-cyan-200/75"
                    }`}
                  />
                  <div>
                    <dt className="text-[10px] font-medium tracking-[0.24em] text-slate-500 uppercase">
                      Education
                    </dt>
                    <dd
                      className={`mt-1 text-sm leading-relaxed ${
                        isLight ? "text-slate-700" : "text-slate-300"
                      }`}
                    >
                      {profile.education}
                    </dd>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3.5">
                <Github
                  size={16}
                  className={`mt-1 shrink-0 ${
                    isLight ? "text-sky-600" : "text-cyan-200/75"
                  }`}
                />
                <div>
                  <dt className="text-[10px] font-medium tracking-[0.24em] text-slate-500 uppercase">
                    GitHub
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 text-sm transition-colors ${
                        isLight
                          ? "text-slate-700 hover:text-sky-700"
                          : "text-slate-300 hover:text-cyan-200"
                      }`}
                    >
                      {profile.handle || "jeckdevl"} <ArrowUpRight size={13} />
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </TiltCard>

          {/* Vision Card */}
          <TiltCard
            variants={staggerItem}
            intensity={7}
            className={`relative overflow-hidden rounded-2xl border p-6 backdrop-blur-md transition-colors md:p-7 ${
              isLight
                ? "border-slate-200/90 bg-gradient-to-br from-sky-50/80 via-white/95 to-slate-100/90 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
                : "border-white/[0.10] bg-gradient-to-br from-white/[0.04] via-[#090b0f]/85 to-[#090b0f]/95 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            }`}
          >
            <div
              className={`tilt-depth-sm flex items-center gap-2 text-[10px] font-semibold tracking-[0.3em] uppercase ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}
            >
              <Sparkles
                size={13}
                className={isLight ? "text-sky-600" : "text-cyan-200/80"}
              />{" "}
              Personal Vision
            </div>
            <p
              className={`mt-3 text-sm leading-8 ${
                isLight ? "text-slate-700" : "text-slate-300"
              }`}
            >
              {profile.vision}
            </p>
          </TiltCard>
        </StaggerGroup>
      </div>
    </section>
  )
}