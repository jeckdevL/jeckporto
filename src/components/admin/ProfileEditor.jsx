import { useEffect, useState } from "react"
import { FileText, Save } from "lucide-react"
import { hasSupabaseConfig, supabase } from "../../lib/supabase"
import { saveProfileFields } from "./profileHelpers"

function formatAboutForTextarea(profileRow, fallbackAbout) {
  if (profileRow?.about) {
    if (Array.isArray(profileRow.about)) return profileRow.about.join("\n\n")
    if (typeof profileRow.about === "string") return profileRow.about
  }
  return Array.isArray(fallbackAbout) ? fallbackAbout.join("\n\n") : String(fallbackAbout || "")
}

export default function ProfileEditor({ fallbackAbout, profileRow, onSaved, onNotify }) {
  const [aboutText, setAboutText] = useState("")
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    setAboutText(formatAboutForTextarea(profileRow, fallbackAbout))
  }, [profileRow, fallbackAbout])

  const handleSave = async (event) => {
    event.preventDefault()
    if (!supabase) return

    const trimmed = aboutText.trim()
    if (!trimmed) {
      onNotify("error", "Teks About Me tidak boleh kosong.")
      return
    }

    setBusy(true)
    onNotify(null)
    try {
      const { error } = await saveProfileFields(profileRow, { about: trimmed })
      if (error) throw new Error(error.message)
      await onSaved()
      onNotify("success", "Teks About Me berhasil diperbarui.")
    } catch (err) {
      onNotify("error", `Gagal menyimpan About Me: ${err?.message || "Terjadi kesalahan."}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="glass rounded-2xl p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-cyan-200">
          <FileText size={18} />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Edit About Me</h2>
          <p className="text-xs text-slate-400">
            Simpan ke tabel <code>profile</code> (pisahkan paragraf dengan baris kosong)
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <textarea
          rows={8}
          value={aboutText}
          onChange={(e) => setAboutText(e.target.value)}
          placeholder="Tulis teks About Me..."
          className="w-full rounded-xl border border-white/15 bg-black/50 p-3.5 text-sm leading-relaxed text-white placeholder-slate-500 focus:border-cyan-200/60 focus:outline-none"
        />

        <button
          type="submit"
          disabled={busy || !hasSupabaseConfig}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-cyan-200/70 hover:bg-cyan-200/25 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save size={16} />
          {busy ? "Menyimpan..." : "Simpan About Me"}
        </button>
      </form>
    </section>
  )
}
