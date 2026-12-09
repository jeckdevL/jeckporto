import { Mail } from "lucide-react"
import { Linkedin, Instagram, Twitter } from "./BrandIcons"
import Github from "./GithubIcon"
import { profile as fallbackProfile } from "../../data/profile"
import { usePortfolio } from "../../context/PortfolioContext"
import { useTheme } from "../../context/ThemeContext"

export default function SocialLinks({ className = "", size = 20, showLabels = false }) {
  const { profile = fallbackProfile } = usePortfolio()
  const { isLight } = useTheme()

  const socials = [
    {
      name: "GitHub",
      url: profile.github,
      icon: Github,
      color: isLight ? "hover:text-slate-950" : "hover:text-white",
    },
    {
      name: "LinkedIn",
      url: profile.linkedin,
      icon: Linkedin,
      color: "hover:text-[#0A66C2]",
    },
    {
      name: "Instagram",
      url: profile.instagram,
      icon: Instagram,
      color: "hover:text-[#E4405F]",
    },
    {
      name: "Email",
      url: `mailto:${profile.email}`,
      icon: Mail,
      color: isLight ? "hover:text-sky-700" : "hover:text-accent",
    },
  ]

  // Filter yang ada URL-nya saja
  const availableSocials = socials.filter((social) => social.url && social.url !== "#")

  if (profile.twitter && profile.twitter !== "#") {
    availableSocials.splice(2, 0, {
      name: "Twitter",
      url: profile.twitter,
      icon: Twitter,
      color: "hover:text-[#1DA1F2]",
    })
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {availableSocials.map((social) => {
        const Icon = social.icon

        return (
          <a
            key={social.name}
            href={social.url}
            target={social.name !== "Email" ? "_blank" : undefined}
            rel={social.name !== "Email" ? "noopener noreferrer" : undefined}
            aria-label={social.name}
            className={`group flex items-center gap-2 transition-colors ${
              isLight ? "text-slate-500" : "text-slate-400"
            } ${social.color}`}
          >
            <Icon size={size} />
            {showLabels && (
              <span className="text-sm font-medium opacity-0 transition-opacity group-hover:opacity-100">
                {social.name}
              </span>
            )}
          </a>
        )
      })}
    </div>
  )
}