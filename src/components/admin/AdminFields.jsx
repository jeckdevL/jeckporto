export const inputClass =
  "w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-200/60 focus:outline-none"

export function Field({ label, hint, multiline, rows = 4, className = "", ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        <span>{label}</span>
        {hint && <span className="font-normal normal-case tracking-normal text-slate-500">{hint}</span>}
      </span>
      {multiline ? (
        <textarea rows={rows} {...props} className={inputClass} />
      ) : (
        <input {...props} className={inputClass} />
      )}
    </label>
  )
}

export function SectionCardHeader({ icon: Icon, title, subtitle, badge }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-cyan-200">
          <Icon size={18} />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold text-white">{title}</h2>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {badge && (
        <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">
          {badge}
        </span>
      )}
    </div>
  )
}

export const parseTextList = (raw) => {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item ?? "").trim()).filter(Boolean)
  }
  if (typeof raw !== "string") return []

  let current = raw.trim()
  if (!current) return []

  for (let i = 0; i < 2; i += 1) {
    try {
      const parsed = JSON.parse(current)
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item ?? "").trim()).filter(Boolean)
      }
      if (typeof parsed === "string") {
        current = parsed.trim()
        continue
      }
      break
    } catch {
      break
    }
  }

  const cleaned = current
    .replace(/^\[+|\]+$/g, "")
    .replace(/^"+|"+$/g, "")
    .replace(/\\"/g, '"')
    .replace(/\\n/g, "\n")

  return cleaned
    .split(/\n{2,}|(?<="),\s*(?=")/)
    .map((item) => item.replace(/^"+|"+$/g, "").trim())
    .filter(Boolean)
}

export const pick = (...vals) => {
  for (const val of vals) {
    if (typeof val === "string" && val.trim() !== "") return val
    if (Array.isArray(val) && val.length > 0) return val
  }
  return ""
}