import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { ArrowLeft, Eye, EyeOff, Lock, LogIn, ShieldCheck, User } from "lucide-react"
import { useAdminAuth } from "../context/AdminAuthContext"
import { hasSupabaseConfig } from "../lib/supabase"

export default function Login() {
  const { isAuthenticated, login } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || "/admin"
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  if (isAuthenticated) return <Navigate to={redirectTo} replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")
    setSubmitting(true)
    try {
      await login(username, password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err?.message || "Gagal melakukan login.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main
      data-no-cursor
      className="relative flex min-h-screen items-center justify-center bg-[#050505] px-5 py-16 text-text-main"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(165,243,252,0.08),transparent_48%)]"
      />
      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium tracking-wider text-slate-400 uppercase hover:text-white"
        >
          <ArrowLeft size={15} /> Kembali ke Portofolio
        </Link>

        <section className="glass rounded-2xl p-7 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-200/30 bg-cyan-200/10 text-cyan-200">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.25em] text-cyan-200/80 uppercase">
                Admin Portal
              </p>
              <h1 className="font-display text-2xl font-bold text-white">Login Dashboard</h1>
            </div>
          </div>

          {!hasSupabaseConfig && (
            <div className="mb-5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> belum dikonfigurasi.
            </div>
          )}

          {error && (
            <div role="alert" className="mb-5 rounded-xl border border-red-400/30 bg-red-500/10 p-3.5 text-xs text-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-username" className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                Username
              </label>
              <div className="relative">
                <User size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username admin"
                  className="w-full rounded-xl border border-white/15 bg-black/50 py-3 pr-4 pl-10 text-sm text-white placeholder-slate-500 focus:border-cyan-200/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-xl border border-white/15 bg-black/50 py-3 pr-11 pl-10 text-sm text-white placeholder-slate-500 focus:border-cyan-200/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || !hasSupabaseConfig}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-200/70 hover:bg-cyan-200/25 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogIn size={17} />
              {submitting ? "Memverifikasi..." : "Masuk ke Dashboard"}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}
