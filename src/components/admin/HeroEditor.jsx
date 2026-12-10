import { useEffect, useState } from "react"
import { Save, Sparkles, Upload } from "lucide-react"
import { Field, SectionCardHeader, pick } from "./AdminFields"

const getInitial = (p, row = {}) => ({
  brand_name: pick(p?.brandName, row?.brand_name) || "jeckdevl",
  logo_url: pick(p?.logoUrl, row?.logo_url) || "/logo.png",
  hero_status_text: pick(p?.heroStatusText, row?.hero_status_text) || "System Online · jeckdevl",
  hero_badge: pick(p?.heroBadge, row?.hero_badge) || "Portfolio & Lab",
  hero_collab_badge: pick(p?.heroCollabBadge, row?.hero_collab_badge) || "Ready to Collaborate",
  hero_greeting: pick(p?.heroGreeting, row?.hero_greeting) || "Hi, I'm",
  hero_title: pick(p?.name, row?.hero_title),
  hero_subtitle: pick(p?.roles?.[0], p?.role, row?.hero_subtitle),
  profile_role_subtitle: pick(
    p?.headline,
    Array.isArray(p?.roles) ? p.roles.join(" · ") : "",
    row?.profile_role_subtitle
  ),
  hero_description: pick(p?.description, row?.hero_description),
  location: pick(p?.location, row?.location),
  github_url: pick(p?.github, p?.github_url, row?.github_url),
  hero_terminal_user:
    pick(p?.heroTerminalUser, row?.hero_terminal_user) || "jeckdevl@workspace:~",
  hero_terminal_os: pick(p?.heroTerminalOs, row?.hero_terminal_os) || "Kali Linux",
  hero_terminal_status:
    pick(p?.heroTerminalStatus, row?.hero_terminal_status) || "Open for Projects",
})

export default function HeroEditor({ profile, row, onSave, uploadLogo, notify, busy }) {
  const [form, setForm] = useState(() => getInitial(profile, row))
  const [uploadingLogo, setUploadingLogo] = useState(false)

  useEffect(() => {
    setForm(getInitial(profile, row))
  }, [profile, row])

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file || !uploadLogo) return
    setUploadingLogo(true)
    notify?.(null)
    try {
      const url = await uploadLogo(file)
      setForm((prev) => ({ ...prev, logo_url: url }))
      notify?.("success", "Logo Navbar berhasil diupload & disimpan.")
    } catch (err) {
      notify?.("error", err?.message || "Gagal mengupload logo.")
    } finally {
      setUploadingLogo(false)
      e.target.value = ""
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <div className="space-y-6">
      <SectionCardHeader
        icon={Sparkles}
        title="Navbar & Hero Section"
        subtitle="Atur logo & nama brand di Navbar, serta seluruh teks di bagian Home/Hero"
      />

      {/* Upload & Preview Logo Navbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/35 p-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/5">
            <img
              src={form.logo_url || "/logo.png"}
              alt="Logo preview"
              className="h-10 w-10 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none"
              }}
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Logo Navbar</p>
            <p className="text-xs text-slate-400">PNG, JPG, WEBP, atau SVG</p>
          </div>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-2 text-xs font-semibold text-white transition hover:bg-cyan-200/25">
          <Upload size={14} />
          {uploadingLogo ? "Mengupload..." : "Upload Logo Baru"}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            disabled={uploadingLogo}
            onChange={handleLogoUpload}
            className="hidden"
          />
        </label>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <Field
          label="Brand Name (Navbar & Hero)"
          value={form.brand_name}
          onChange={set("brand_name")}
          placeholder="jeckdevl"
        />
        <Field
          label="Logo URL"
          hint="Otomatis terisi saat upload"
          value={form.logo_url}
          onChange={set("logo_url")}
          placeholder="/logo.png"
        />

        <Field
          label="Status Pill Atas"
          value={form.hero_status_text}
          onChange={set("hero_status_text")}
          placeholder="System Online · jeckdevl"
        />
        <Field
          label="Badge Atas"
          value={form.hero_badge}
          onChange={set("hero_badge")}
          placeholder="Portfolio & Lab"
        />

        <Field
          label="Badge Intro"
          value={form.hero_collab_badge}
          onChange={set("hero_collab_badge")}
          placeholder="Ready to Collaborate"
        />
        <Field
          label="Teks Sapaan"
          value={form.hero_greeting}
          onChange={set("hero_greeting")}
          placeholder="Hi, I'm"
        />

        <Field label="Nama / Hero Title" value={form.hero_title} onChange={set("hero_title")} />
        <Field
          label="Role Utama (Hero Subtitle)"
          value={form.hero_subtitle}
          onChange={set("hero_subtitle")}
        />
        <Field
          label="Headline Profil"
          hint="Tampil di bawah foto & metadata"
          value={form.profile_role_subtitle}
          onChange={set("profile_role_subtitle")}
          className="md:col-span-2"
        />
        <Field
          label="Deskripsi Hero"
          multiline
          rows={4}
          value={form.hero_description}
          onChange={set("hero_description")}
          className="md:col-span-2"
        />
        <Field label="Lokasi" value={form.location} onChange={set("location")} />
        <Field label="GitHub URL" value={form.github_url} onChange={set("github_url")} />

        <div className="md:col-span-2 mt-2 border-t border-white/10 pt-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-200/80">
            Kartu Terminal Hero
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <Field
              label="Terminal Header"
              value={form.hero_terminal_user}
              onChange={set("hero_terminal_user")}
            />
            <Field
              label="OS"
              value={form.hero_terminal_os}
              onChange={set("hero_terminal_os")}
            />
            <Field
              label="Status"
              value={form.hero_terminal_status}
              onChange={set("hero_terminal_status")}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={busy || uploadingLogo}
          className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-200/25 disabled:opacity-50"
        >
          <Save size={16} />
          {busy ? "Menyimpan..." : "Simpan Navbar & Hero"}
        </button>
      </form>
    </div>
  )
}