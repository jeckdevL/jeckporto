import { useState } from "react"
import { Briefcase, Edit3, Plus, Trash2, X } from "lucide-react"
import { Field, SectionCardHeader } from "./AdminFields"

const EMPTY = { title: "", role: "", period: "", tagline: "", description: "" }

export default function InitiativesManager({ items = [], create, update, remove, run }) {
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)

  const reset = () => {
    setForm(EMPTY)
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const title = form.title.trim()
    if (!title) {
      run(Promise.reject(new Error("Judul initiative wajib diisi.")))
      return
    }
    run(
      (async () => {
        await (editingId ? update(editingId, { ...form, title }) : create({ ...form, title }))
        reset()
      })()
    )
  }

  const startEdit = (item) => {
    setEditingId(item.id)
    setForm({
      title: item.title || item.name || "",
      role: item.role || "",
      period: item.period || "",
      tagline: item.tagline || "",
      description: item.description || "",
    })
  }

  return (
    <div className="space-y-6">
      <SectionCardHeader
        icon={Briefcase}
        title="Initiatives Manager"
        subtitle="Item pertama akan ditampilkan di section 04 — Initiative"
        badge={`${items.length} Initiatives`}
      />

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-xl border border-white/10 bg-black/35 p-4 md:grid-cols-2"
      >
        <Field
          label="Nama Initiative"
          required
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          placeholder="Contoh: jeckdevl Studio"
        />
        <Field
          label="Tagline"
          value={form.tagline}
          onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
          placeholder="Build clean systems, explore further..."
        />
        <Field
          label="Role (Opsional)"
          value={form.role}
          onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
        />
        <Field
          label="Periode (Opsional)"
          value={form.period}
          onChange={(e) => setForm((p) => ({ ...p, period: e.target.value }))}
          placeholder="2025 - Sekarang"
        />
        <Field
          label="Deskripsi"
          multiline
          rows={3}
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          className="md:col-span-2"
        />

        <div className="md:col-span-2 flex flex-wrap gap-2">
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-200/25"
          >
            <Plus size={16} />
            {editingId ? "Update Initiative" : "Tambah Initiative"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/[0.05]"
            >
              <X size={15} /> Batal Edit
            </button>
          )}
        </div>
      </form>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 py-10 text-center text-sm text-slate-400">
          Belum ada initiative di Supabase.
        </div>
      ) : (
        <div className="grid gap-3">
          {items.map((item, idx) => (
            <article
              key={item.id || idx}
              className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-black/30 p-4 sm:flex-row sm:items-start"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white">{item.title || item.name}</h3>
                  {idx === 0 && (
                    <span className="rounded-full border border-cyan-200/30 bg-cyan-200/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                      Aktif di Home
                    </span>
                  )}
                </div>
                {item.tagline && <p className="text-xs italic text-cyan-200/80">“{item.tagline}”</p>}
                {item.description && <p className="text-sm text-slate-400">{item.description}</p>}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-cyan-200 hover:bg-white/[0.05]"
                >
                  <Edit3 size={13} /> Edit
                </button>
                <button
                  type="button"
                  disabled={item?.id === undefined || item?.id === null}
                  onClick={() => run(remove(item.id))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/25 bg-red-500/10 px-3 py-1.5 text-xs text-red-200 hover:bg-red-500/20 disabled:opacity-50"
                >
                  <Trash2 size={13} /> Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}