import { useState } from "react"
import { Code2, Edit3, ExternalLink, Plus, Trash2, X } from "lucide-react"
import { Field, SectionCardHeader } from "./AdminFields"

const EMPTY = {
  title: "",
  description: "",
  tech_stack: "",
  demo_url: "",
  repo_url: "",
  image_url: "",
}

export default function ProjectsManager({ items = [], create, update, remove, run }) {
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
      run(Promise.reject(new Error("Judul project wajib diisi.")))
      return
    }
    const payload = {
      title,
      description: form.description.trim(),
      tech_stack: form.tech_stack
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
      demo_url: form.demo_url.trim(),
      repo_url: form.repo_url.trim(),
      image_url: form.image_url.trim(),
    }

    run(
      (async () => {
        await (editingId ? update(editingId, payload) : create(payload))
        reset()
      })()
    )
  }

  const startEdit = (item) => {
    setEditingId(item.id)
    setForm({
      title: item.title ?? "",
      description: item.description ?? "",
      tech_stack: Array.isArray(item.tech_stack)
        ? item.tech_stack.join(", ")
        : Array.isArray(item.tech)
          ? item.tech.join(", ")
          : item.tech_stack ?? "",
      demo_url: item.demo_url ?? item.url ?? "",
      repo_url: item.repo_url ?? "",
      image_url: item.image_url ?? "",
    })
  }

  return (
    <div className="space-y-6">
      <SectionCardHeader
        icon={Code2}
        title="Projects Manager"
        subtitle="Kelola daftar project yang tampil di section Featured Projects & halaman /projects"
        badge={`${items.length} Projects`}
      />

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-xl border border-white/10 bg-black/35 p-4 md:grid-cols-2"
      >
        <Field
          label="Judul Project"
          required
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
          placeholder="Contoh: Sistem ERP Mini"
        />
        <Field
          label="Tech Stack"
          hint="Pisahkan dengan koma"
          value={form.tech_stack}
          onChange={(e) => setForm((p) => ({ ...p, tech_stack: e.target.value }))}
          placeholder="React, Vite, Supabase, Tailwind"
        />
        <Field
          label="Deskripsi"
          multiline
          rows={3}
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          className="md:col-span-2"
        />
        <Field
          label="Demo / Live URL"
          value={form.demo_url}
          onChange={(e) => setForm((p) => ({ ...p, demo_url: e.target.value }))}
          placeholder="https://..."
        />
        <Field
          label="Repository URL"
          value={form.repo_url}
          onChange={(e) => setForm((p) => ({ ...p, repo_url: e.target.value }))}
          placeholder="https://github.com/..."
        />
        <Field
          label="Image URL (Opsional)"
          value={form.image_url}
          onChange={(e) => setForm((p) => ({ ...p, image_url: e.target.value }))}
          className="md:col-span-2"
        />

        <div className="md:col-span-2 flex flex-wrap gap-2">
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-200/25"
          >
            <Plus size={16} />
            {editingId ? "Update Project" : "Tambah Project"}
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
          Belum ada project di Supabase.
        </div>
      ) : (
        <div className="grid gap-3">
          {items.map((item, idx) => {
            const techs = Array.isArray(item.tech) ? item.tech : item.tech_stack || []
            const url = item.demo_url || item.url
            return (
              <article
                key={item.id || idx}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-black/30 p-4 sm:flex-row sm:items-start"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-cyan-200/80">
                      {item.number || String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="truncate font-semibold text-white">{item.title}</h3>
                    {url && (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-cyan-200"
                        title="Buka Demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-sm leading-relaxed text-slate-400">{item.description}</p>
                  )}
                  {techs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {techs.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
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
            )
          })}
        </div>
      )}
    </div>
  )
}