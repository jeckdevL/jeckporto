import { useTheme } from "../../context/ThemeContext"

export default function Marquee({ items, className = "" }) {
  const { isLight } = useTheme()
  const row = [...items, ...items]

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className={`flex shrink-0 items-center font-display text-sm font-medium tracking-[0.28em] whitespace-nowrap uppercase transition-colors duration-300 md:text-base ${
              isLight ? "text-slate-500" : "text-slate-500"
            }`}
          >
            {item}
            <span
              className={`mx-5 transition-colors duration-300 md:mx-8 ${
                isLight ? "text-slate-950/20" : "text-white/20"
              }`}
            >
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}