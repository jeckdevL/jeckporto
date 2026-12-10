import { Heart } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { profile as fallbackProfile } from "../../data/profile"
import { usePortfolio } from "../../context/PortfolioContext"
import { useTheme } from "../../context/ThemeContext"
import SocialLinks from "../ui/SocialLinks"
import LaserDivider from "../ui/LaserDivider"

const currentYear = new Date().getFullYear()

export default function Footer() {
  const { isLight } = useTheme()
  const { profile = fallbackProfile } = usePortfolio()
  const navigate = useNavigate()

  return (
    <footer
      className={`relative z-10 mt-auto border-t px-5 py-7 transition-colors duration-500 ${
        isLight
          ? "border-slate-200/90 bg-[#eef1f5] text-slate-600"
          : "border-white/[0.08] bg-[#050505] text-slate-400"
      }`}
    >
      <LaserDivider accent="cyan" />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row">
        <p
          onDoubleClick={() => navigate("/login")}
          className={`select-none text-sm ${isLight ? "text-slate-600" : "text-slate-400"}`}
        >
          © {currentYear} {profile.footerName || profile.firstName}. All rights reserved.
        </p>

        <div
          className={`flex items-center gap-2 text-xs ${
            isLight ? "text-slate-500" : "text-slate-500"
          }`}
        >
          Built with{" "}
          <Heart
            size={13}
            className={isLight ? "text-sky-600" : "text-white"}
          />
          {profile.footerText || "React & Motion"}
        </div>

        <SocialLinks size={20} />
      </div>
    </footer>
  )
}