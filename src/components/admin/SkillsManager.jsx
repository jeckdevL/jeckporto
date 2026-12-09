import { useState } from "react"
import { Edit3, Layers, Plus, Trash2 } from "lucide-react"
import { hasSupabaseConfig, supabase } from "../../lib/supabase"

const CATEGORIES = [
  "Full-Stack Development",
  "Frontend Development",
  "Backend & Web Systems",
  "Database",
  "Linux & Networking",
  "Cybersecurity",
  "Developer Tools",
]

export default function SkillsManager({ rawSkills, skillsFromDb, onSaved, onNotify, createSkill, updateSkill, deleteSkill }) {
  const [name, setName] = useState("")
  const [category, setCategory] = useState("Full-Stack Development")
  const [busy, setBusy] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [editing, setEditing] = useState(null)

  const handleAdd = async (event) => {
    event.preventDefault()
    if (!supabase) return
    const trimmedName = name.trim()
    const trimmedCat = category.trim()
    if (!trimmedName) {
      onNotify("error", "Nama skill tidak boleh kosong.")
      return
    }
    setBusy(true)
    onNotify(null)
    try {
      const payload = trimmedCat ? { name: trimmedName, category: trimmedCat } : { name: trimmedName }
      if (editing) await updateSkill(editing.id, payload)
      else await createSkill(payload)
      setName("")
      setEditing(null)
      await onSaved()
      onNotify("success", `Skill "${trimmedName}" berhasil ${editing ? "diubah" : "ditambahkan"}.`)
    } catch (err) {
      onNotify("error", `Gagal menambahkan skill: ${err?.message || "Terjadi kesalahan."}`)
    } finally {
      setBusy(false)
    }
  }

  const handleDelete = async (skill) => {
    if (!supabase || skill?.id === undefined || skill?.id === null) return
    setDeletingId(skill.id)
    onNotify(null)
    try {
      const { error } = await supabase.from("skills").delete().eq("id", skill.id).select()
      if (error) throw new Error(error.message)
      await onSaved()
      onNotify("success", `Skill "${skill.name || skill.title || skill.id}" berhasil dihapus.`)
    } catch (err) {
      onNotify("error", `Gagal menghapus skill: ${err?.message || "Terjadi kesalahan."}`)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="glass rounded-2xl p-6 lg:col-span-7">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-cyan-200"><Layers size={18} /></span><div><h2 className="font-display text-lg font-semibold text-white">Manajemen Skill</h2><p className="text-xs text-slate-400">Tambah atau hapus skill di tabel <code>skills</code></p></div></div>
        <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">{rawSkills.length} Skill di DB</span>
      </div>
      <form onSubmit={handleAdd} className="mb-6 grid gap-3 rounded-xl border border-white/10 bg-black/40 p-4 sm:grid-cols-[1fr_1fr_auto]">
        <div><label htmlFor="skill-name" className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Nama Skill</label><input id="skill-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: TypeScript" className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-200/60 focus:outline-none" /></div>
        <div><label htmlFor="skill-category" className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Kategori</label><input id="skill-category" list="skill-category-list" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Kategori skill" className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-200/60 focus:outline-none" /><datalist id="skill-category-list">{CATEGORIES.map((cat) => <option key={cat} value={cat} />)}</datalist></div>
        <div className="flex items-end"><button type="submit" disabled={busy || !hasSupabaseConfig} className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-200/25 disabled:opacity-50 sm:w-auto"><Plus size={16} />{busy ? "Menyimpan..." : editing ? "Simpan perubahan" : "Tambah"}</button></div>
      </form>
      {!skillsFromDb && <div className="mb-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs text-slate-300">Belum ada skill di tabel <code>skills</code>. Halaman utama memakai fallback lokal hingga skill ditambahkan.</div>}
      {rawSkills.length === 0 ? <div className="rounded-xl border border-dashed border-white/15 py-10 text-center text-sm text-slate-400">Belum ada data skill di Supabase.</div> : <ul className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-black/35">{rawSkills.map((skill) => { const label = skill.name || skill.skill || skill.title || (Array.isArray(skill.items) ? skill.items.join(", ") : `Skill #${skill.id}`); return <li key={skill.id} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white/[0.03]"><div className="min-w-0"><p className="truncate text-sm font-medium text-white">{label}</p><p className="mt-0.5 text-[11px] text-slate-400">{skill.category || "Umum"}</p></div><button type="button" onClick={() => { setEditing(skill); setName(skill.name || skill.skill || skill.title || ""); setCategory(skill.category || "") }} className="inline-flex items-center gap-1.5 text-xs text-cyan-200"><Edit3 size={14} />Edit</button><button type="button" onClick={() => handleDelete(skill)} disabled={deletingId === skill.id} aria-label={`Hapus skill ${label}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-400/25 bg-red-500/10 px-3 py-1.5 text-xs text-red-200 hover:bg-red-500/20 disabled:opacity-50"><Trash2 size={14} />{deletingId === skill.id ? "Menghapus..." : "Hapus"}</button></li> })}</ul>}
    </section>
  )
} 
