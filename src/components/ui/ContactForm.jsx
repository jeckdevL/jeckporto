import { useState } from "react"
import { motion } from "motion/react"
import { Send, CheckCircle } from "lucide-react"
import { profile } from "../../data/profile"
import { useTheme } from "../../context/ThemeContext"

export default function ContactForm() {
  const { isLight } = useTheme()
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    const targetEmail = profile.email || "isman.dzaky14@gmail.com"
    const subject = encodeURIComponent(`Pesan Portfolio dari ${formState.name}`)
    const body = encodeURIComponent(
      `Nama: ${formState.name}\nEmail: ${formState.email}\n\nPesan:\n${formState.message}`
    )

    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`

    setSent(true)
    setFormState({ name: "", email: "", message: "" })
    setTimeout(() => setSent(false), 5000)
  }

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const inputClass = isLight
    ? "w-full rounded-lg border border-slate-200/90 bg-slate-50/90 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-600"
    : "w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"

  const labelClass = isLight
    ? "mb-2 block text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase"
    : "mb-2 block text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase"

  return (
    <motion.form
      initial={false}
      whileInView={undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      onSubmit={handleSubmit}
      className={`space-y-5 rounded-2xl border p-6 backdrop-blur-md transition-colors duration-300 md:p-7 ${
        isLight
          ? "border-slate-200/90 bg-white/90 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
          : "glass border-white/[0.10]"
      }`}
    >
      <div>
        <label htmlFor="name" className={labelClass}>
          Nama
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formState.name}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="Nama kamu"
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formState.email}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="email@example.com"
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          value={formState.message}
          onChange={handleChange}
          required
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Tulis pesan kamu di sini..."
        />
      </div>

      <button
        type="submit"
        className={`flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold transition-all ${
          isLight
            ? "bg-gradient-to-r from-slate-900 via-slate-800 to-sky-800 text-white shadow-[0_10px_24px_rgba(15,23,42,0.16)] hover:shadow-[0_14px_30px_rgba(2,132,199,0.25)] hover:brightness-105"
            : "bg-gradient-to-r from-white to-zinc-300 text-black shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:shadow-[0_0_38px_rgba(255,255,255,0.5)] hover:brightness-110"
        }`}
      >
        {sent ? (
          <>
            <CheckCircle size={18} />
            Membuka Aplikasi Email...
          </>
        ) : (
          <>
            <Send size={18} />
            Kirim Pesan
          </>
        )}
      </button>

      {sent && (
        <motion.p
          initial={{ y: -10 }}
          animate={{ y: 0 }}
          className={`rounded-lg border px-4 py-3 text-sm ${
            isLight
              ? "border-emerald-600/30 bg-emerald-50 text-emerald-800"
              : "border-green-500/30 bg-green-500/10 text-green-300"
          }`}
        >
          Aplikasi email kamu sudah dibuka dengan format pesan siap kirim ke{" "}
          <span
            className={`font-semibold ${
              isLight ? "text-slate-950" : "text-white"
            }`}
          >
            {profile.email || "isman.dzaky14@gmail.com"}
          </span>
          .
        </motion.p>
      )}
    </motion.form>
  )
}