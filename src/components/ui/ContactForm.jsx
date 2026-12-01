import { useState } from "react"
import { motion } from "motion/react"
import { Send, CheckCircle } from "lucide-react"
import { profile } from "../../data/profile"

export default function ContactForm() {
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

  return (
    <motion.form
      initial={false}
      whileInView={undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      onSubmit={handleSubmit}
      className="glass space-y-5 rounded-2xl p-6 md:p-7"
    >
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase"
        >
          Nama
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formState.name}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          placeholder="Nama kamu"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formState.email}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          placeholder="email@example.com"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase"
        >
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          value={formState.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          placeholder="Tulis pesan kamu di sini..."
        />
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-white to-zinc-300 px-6 py-3.5 text-sm font-semibold text-black shadow-[0_0_25px_rgba(255,255,255,0.25)] transition-all hover:shadow-[0_0_38px_rgba(255,255,255,0.5)] hover:brightness-110"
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
          className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300"
        >
          Aplikasi email kamu sudah dibuka dengan format pesan siap kirim ke{" "}
          <span className="font-semibold text-white">
            {profile.email || "isman.dzaky14@gmail.com"}
          </span>
          .
        </motion.p>
      )}
    </motion.form>
  )
}