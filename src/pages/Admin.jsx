import { useEffect, useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import {
  ArrowLeft,
  Briefcase,
  Code2,
  Eye,
  EyeOff,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Save,
  Shield,
  Sparkles,
  User,
  X,
} from "lucide-react"
import { useAdminAuth } from "../context/AdminAuthContext"
import { usePortfolio } from "../context/PortfolioContext"
import { hasSupabaseConfig } from "../lib/supabase"
import { Field, SectionCardHeader, pick } from "../components/admin/AdminFields"
import HeroEditor from "../components/admin/HeroEditor"
import AboutEditor from "../components/admin/AboutEditor"
import SkillsManager from "../components/admin/SkillsManager"
import ProjectsManager from "../components/admin/ProjectsManager"
import InitiativesManager from "../components/admin/InitiativesManager"
import ContactEditor from "../components/admin/ContactEditor"

const TABS = [
  { id: "hero", label: "Hero", icon: Sparkles },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Layers },
  { id: "projects", label: "Projects", icon: Code2 },
  { id: "initiatives", label: "Initiatives", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
  { id: "security", label: "Keamanan", icon: KeyRound },
]

function SkillsTab({ p, onSaveSection, busy, notify }) {
  const [heading, setHeading] = useState(() =>
    pick(p.profile?.skillsHeading, p.profileRow?.skills_heading)
  )
  const [description, setDescription] = useState(() =>
    pick(p.profile?.skillsDescription, p.profileRow?.skills_description)
  )

  useEffect(() => {
    setHeading(pick(p.profile?.skillsHeading, p.profileRow?.skills_heading))
    setDescription(pick(p.profile?.skillsDescription, p.profileRow?.skills_description))
  }, [p.profile, p.profileRow])

  const submitHeader = (e) => {
    e.preventDefault()
    onSaveSection({ skills_heading: heading, skills_description: description })
  }

  return (
    <div className="space-y-8">
      <div>
        <SectionCardHeader
          icon={Layers}
          title="Skills Section Header"
          subtitle="Judul & deskripsi yang tampil di atas daftar kartu skill"
        />
        <form onSubmit={submitHeader} className="grid gap-4 md:grid-cols-2">
          <Field
            label="Judul Section Skills"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
          />
          <Field
            label="Deskripsi Section Skills"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button
            type="submit"
            disabled={busy}
            className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-200/25 disabled:opacity-50"
          >
            <Save size={16} />
            {busy ? "Menyimpan..." : "Simpan Header Skills"}
          </button>
        </form>
      </div>

      <div className="border-t border-white/10 pt-6">
        <SkillsManager
          rawSkills={p.rawSkills}
          skillsFromDb={p.rawSkills.length > 0}
          onSaved={p.reload}
          onNotify={notify}
          createSkill={p.createSkill}
          updateSkill={p.updateSkill}
          deleteSkill={p.deleteSkill}
        />
      </div>
    </div>
  )
}

function ProjectsTab({ p, onSaveSection, busy, run }) {
  const [heading, setHeading] = useState(() =>
    pick(p.profile?.projectsHeading, p.profileRow?.projects_heading)
  )
  const [description, setDescription] = useState(() =>
    pick(p.profile?.projectsDescription, p.profileRow?.projects_description)
  )

  useEffect(() => {
    setHeading(pick(p.profile?.projectsHeading, p.profileRow?.projects_heading))
    setDescription(pick(p.profile?.projectsDescription, p.profileRow?.projects_description))
  }, [p.profile, p.profileRow])

  const submitHeader = (e) => {
    e.preventDefault()
    onSaveSection({ projects_heading: heading, projects_description: description })
  }

  return (
    <div className="space-y-8">
      <div>
        <SectionCardHeader
          icon={Code2}
          title="Projects Section Header"
          subtitle="Judul & deskripsi yang tampil di atas daftar project"
        />
        <form onSubmit={submitHeader} className="grid gap-4 md:grid-cols-2">
          <Field
            label="Judul Section Projects"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
          />
          <Field
            label="Deskripsi Section Projects"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button
            type="submit"
            disabled={busy}
            className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-200/25 disabled:opacity-50"
          >
            <Save size={16} />
            {busy ? "Menyimpan..." : "Simpan Header Projects"}
          </button>
        </form>
      </div>

      <div className="border-t border-white/10 pt-6">
        <ProjectsManager
          items={p.projects}
          create={p.createProject}
          update={p.updateProject}
          remove={p.deleteProject}
          run={run}
        />
      </div>
    </div>
  )
}

function InitiativesTab({ p, onSaveSection, busy, run }) {
  const getMarqueeText = () => {
    if (p.profileRow?.initiatives_marquee) return p.profileRow.initiatives_marquee
    return Array.isArray(p.profile?.initiativesMarquee)
      ? p.profile.initiativesMarquee.join(", ")
      : ""
  }

  const [marquee, setMarquee] = useState(getMarqueeText)

  useEffect(() => {
    setMarquee(getMarqueeText())
  }, [p.profile, p.profileRow])

  const submitMarquee = (e) => {
    e.preventDefault()
    onSaveSection({ initiatives_marquee: marquee })
  }

  return (
    <div className="space-y-8">
      <div>
        <SectionCardHeader
          icon={Briefcase}
          title="Marquee Teks Berjalan"
          subtitle="Teks berjalan di bagian bawah section Initiatives"
        />
        <form onSubmit={submitMarquee} className="space-y-4">
          <Field
            label="Item Marquee"
            hint="Pisahkan dengan koma (,) atau baris baru"
            value={marquee}
            onChange={(e) => setMarquee(e.target.value)}
          />
          <button
            type="submit"
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-200/25 disabled:opacity-50"
          >
            <Save size={16} />
            {busy ? "Menyimpan..." : "Simpan Marquee"}
          </button>
        </form>
      </div>

      <div className="border-t border-white/10 pt-6">
        <InitiativesManager
          items={p.initiatives}
          create={p.createInitiative}
          update={p.updateInitiative}
          remove={p.deleteInitiative}
          run={run}
        />
      </div>
    </div>
  )
}

function SecurityTab({ adminEmail, onChangePassword, notify }) {
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    notify(null, null)

    if (newPassword.length < 6) {
      notify("error", "Password baru minimal 6 karakter.")
      return
    }
    if (newPassword !== confirmPassword) {
      notify("error", "Konfirmasi password tidak cocok.")
      return
    }

    setSaving(true)
    try {
      await onChangePassword(newPassword)
      setNewPassword("")
      setConfirmPassword("")
      notify("success", "Password admin berhasil diperbarui.")
    } catch (err) {
      notify("error", err?.message || "Gagal memperbarui password.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <SectionCardHeader
        icon={KeyRound}
        title="Keamanan Akun"
        subtitle={`Ubah password untuk akun admin (${adminEmail || "Supabase Auth"})`}
      />

      <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
        <div>
          <label
            htmlFor="new-admin-password"
            className="mb-1.5 block text-xs font-medium tracking-wider text-slate-300 uppercase"
          >
            Password Baru
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
            />
            <input
              id="new-admin-password"
              type={showNew ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pr-11 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowNew((prev) => !prev)}
              aria-label={showNew ? "Sembunyikan password" : "Lihat password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="confirm-admin-password"
            className="mb-1.5 block text-xs font-medium tracking-wider text-slate-300 uppercase"
          >
            Konfirmasi Password Baru
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
            />
            <input
              id="confirm-admin-password"
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi password baru"
              className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pr-11 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={showConfirm ? "Sembunyikan password" : "Lihat password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-200/25 disabled:opacity-50"
        >
          <Save size={16} />
          {saving ? "Menyimpan..." : "Update Password"}
        </button>
      </form>
    </div>
  )
}

export default function Admin() {
  const { admin, logout, changePassword } = useAdminAuth()
  const p = usePortfolio()
  const nav = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const getValidTab = (candidate) =>
    TABS.some((item) => item.id === candidate) ? candidate : "hero"

  const [tab, setTab] = useState(() => getValidTab(searchParams.get("tab")))
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const requested = searchParams.get("tab")
    if (requested && TABS.some((item) => item.id === requested)) {
      setTab(requested)
    }
  }, [searchParams])

  const notify = (type, text) => {
    if (!type || !text) {
      setStatus(null)
      return
    }
    setStatus({ type: type === "error" ? "error" : "success", text })
  }

  const run = async (promise) => {
    setBusy(true)
    setStatus(null)
    try {
      await Promise.resolve(promise)
      setStatus({ type: "success", text: "Perubahan berhasil disimpan." })
    } catch (err) {
      setStatus({ type: "error", text: err?.message || "Gagal menyimpan perubahan." })
    } finally {
      setBusy(false)
    }
  }

  return (
    <main data-no-cursor className="relative z-10 bg-transparent px-4 py-8 text-white sm:px-6 md:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:p-6">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-200">
              <Shield size={15} /> Admin Dashboard
            </div>
            <h1 className="mt-1.5 text-2xl font-bold">Kelola Portofolio</h1>
            <p className="text-xs text-slate-400">{admin?.email || admin?.username}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={p.reload}
              title="Refresh Data"
              className="rounded-xl border border-white/15 p-2.5 text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <RefreshCw size={16} />
            </button>
            <Link
              to="/"
              title="Kembali ke Home"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <ArrowLeft size={15} /> Lihat Site
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logout()
                nav("/login")
              }}
              title="Logout"
              className="rounded-xl border border-red-400/30 p-2.5 text-red-300 transition hover:bg-red-500/10"
            >
              <LogOut size={16} />
            </button>
          </div>
        </header>

        {!hasSupabaseConfig && (
          <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
            Supabase belum dikonfigurasi.
          </div>
        )}

        {status && (
          <div
            className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-sm ${
              status.type === "error"
                ? "border-red-400/35 bg-red-500/10 text-red-200"
                : "border-cyan-400/30 bg-cyan-500/10 text-cyan-100"
            }`}
          >
            <span>{status.text}</span>
            <button
              type="button"
              onClick={() => setStatus(null)}
              className="rounded p-1 opacity-70 hover:opacity-100"
            >
              <X size={15} />
            </button>
          </div>
        )}

        <nav className="flex gap-2 overflow-x-auto rounded-xl border border-white/10 bg-white/[.03] p-2">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id)
                setStatus(null)
                setSearchParams(id === "hero" ? {} : { tab: id }, { replace: true })
              }}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                tab === id
                  ? "bg-cyan-200/20 text-cyan-100 shadow-sm"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </nav>

        <section className="glass rounded-2xl p-5 md:p-7">
          {tab === "hero" && (
            <HeroEditor
              profile={p.profile}
              row={p.profileRow}
              onSave={(v) => run(p.updateProfile(v))}
              uploadLogo={p.uploadLogo}
              notify={notify}
              busy={busy}
            />
          )}
          {tab === "about" && (
            <AboutEditor
              profile={p.profile}
              row={p.profileRow}
              onSave={(v) => run(p.updateProfile(v))}
              notify={notify}
              busy={busy}
            />
          )}
          {tab === "skills" && (
            <SkillsTab
              p={p}
              onSaveSection={(v) => run(p.updateProfile(v))}
              busy={busy}
              notify={notify}
            />
          )}
          {tab === "projects" && (
            <ProjectsTab
              p={p}
              onSaveSection={(v) => run(p.updateProfile(v))}
              busy={busy}
              run={run}
            />
          )}
          {tab === "initiatives" && (
            <InitiativesTab
              p={p}
              onSaveSection={(v) => run(p.updateProfile(v))}
              busy={busy}
              run={run}
            />
          )}
          {tab === "contact" && (
            <ContactEditor
              profile={p.profile}
              row={p.profileRow}
              onSave={(v) => run(p.updateProfile(v))}
              busy={busy}
            />
          )}
          {tab === "security" && (
            <SecurityTab
              adminEmail={admin?.email || admin?.username}
              onChangePassword={changePassword}
              notify={notify}
            />
          )}
        </section>
      </div>
    </main>
  )
}