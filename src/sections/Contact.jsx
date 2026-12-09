import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { MapPin } from "lucide-react"
import { profile as fallbackProfile } from "../data/profile"
import { usePortfolio } from "../context/PortfolioContext"
import { useTheme } from "../context/ThemeContext"
import GlowButton from "../components/ui/GlowButton"
import Github from "../components/ui/GithubIcon"
import SectionHeading from "../components/ui/SectionHeading"
import SocialLinks from "../components/ui/SocialLinks"
import ContactForm from "../components/ui/ContactForm"
import { Reveal } from "../components/ui/Reveal"
import TextScramble from "../components/ui/TextScramble"
import TiltCard from "../components/ui/TiltCard"

export default function Contact() {
  const reduceMotion = useReducedMotion()
  const { profile = fallbackProfile } = usePortfolio()
  const { isLight } = useTheme()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-x-clip bg-transparent px-4 py-20 sm:px-5 sm:py-24 md:px-8 md:py-28"
    >
      <motion.p
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: backgroundY }}
        className={`pointer-events-none absolute inset-x-0 top-8 z-0 text-center font-display text-[26vw] leading-none font-extrabold tracking-tight select-none sm:text-[22vw] ${
          isLight ? "text-slate-950/[0.03]" : "text-white/[0.02]"
        }`}
      >
        JECK
      </motion.p>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            index="05"
            eyebrow="Get In Touch"
            title={profile.contactHeadline}
            description={profile.contactSubtext}
          />

          <Reveal delay={0.2} className="mt-7 sm:mt-8">
            <div className="flex flex-wrap items-center gap-4">
              <GlowButton
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={18} />
                Kunjungi GitHub
              </GlowButton>

              <span
                className={`inline-flex items-center gap-1.5 text-xs tracking-[0.2em] uppercase ${
                  isLight ? "text-slate-500" : "text-slate-400"
                }`}
              >
                <MapPin
                  size={14}
                  className={isLight ? "text-sky-600" : "text-cyan-200/75"}
                />{" "}
                {profile.location}
              </span>
            </div>

            {/* Social Links */}
            <div className="mt-7 sm:mt-8">
              <p
                className={`mb-3 text-[11px] font-medium tracking-[0.3em] uppercase ${
                  isLight ? "text-slate-500" : "text-slate-500"
                }`}
              >
                Connect with me
              </p>
              <SocialLinks size={20} />
            </div>
          </Reveal>

          <Reveal delay={0.32} className="mt-9 pt-2 sm:mt-10">
            <p
              className={`mb-2 text-[10px] font-medium tracking-[0.34em] uppercase ${
                isLight ? "text-slate-500" : "text-slate-500"
              }`}
            >
              Stay connected
            </p>
            <p
              className={`font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-4xl ${
                isLight ? "text-slate-950" : "text-white"
              }`}
            >
              <TextScramble
                text={profile.tagline || "LET'S BUILD SOMETHING IMPACTFUL."}
                duration={1100}
                delay={0}
                hoverRescramble
                immediate
                className={`cursor-default ${isLight ? "text-slate-950" : "text-white"}`}
              />
            </p>
            <p
              className={`mt-2.5 text-sm leading-relaxed italic ${
                isLight ? "text-slate-600" : "text-slate-400"
              }`}
            >
              {profile.taglineSub}
            </p>
          </Reveal>
        </div>

        {/* Contact Form */}
        <div className="flex flex-col gap-5 sm:gap-6">
          <ContactForm />

          <Reveal delay={0.28}>
            <TiltCard
              intensity={7}
              className={`relative overflow-hidden rounded-2xl border p-6 backdrop-blur-md transition-colors sm:p-7 ${
                isLight
                  ? "border-slate-200/90 bg-white/90 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
                  : "border-white/[0.10] bg-[#090b0f]/85 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
              }`}
            >
              <p
                className={`tilt-depth-sm text-[10px] font-semibold tracking-[0.32em] uppercase ${
                  isLight ? "text-slate-500" : "text-slate-500"
                }`}
              >
                Personal Vision
              </p>
              <p
                className={`mt-3 text-sm leading-8 ${
                  isLight ? "text-slate-700" : "text-slate-300"
                }`}
              >
                {profile.vision}
              </p>

              <div className="mt-5 pt-2">
                <p
                  className={`text-[10px] font-semibold tracking-[0.32em] uppercase ${
                    isLight ? "text-slate-500" : "text-slate-500"
                  }`}
                >
                  A Note To Myself
                </p>
                <p
                  className={`mt-3 text-sm leading-7 ${
                    isLight ? "text-slate-600" : "text-slate-400"
                  }`}
                >
                  “{profile.quote}”
                </p>
                {profile.verse && (
                  <p
                    className={`mt-2.5 text-xs font-semibold tracking-wide ${
                      isLight ? "text-sky-700" : "text-cyan-200/85"
                    }`}
                  >
                    — {profile.verse}
                  </p>
                )}
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}