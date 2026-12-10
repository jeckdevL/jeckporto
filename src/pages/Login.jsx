import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, LogIn, Mail, ShieldCheck } from "lucide-react"
import { useAdminAuth } from "../context/AdminAuthContext"
import { hasSupabaseConfig, supabase } from "../lib/supabase"

export default function Login() {
  const { isAuthenticated, loading, login } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || "/admin"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [forgotMode, setForgotMode] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [resetMessage, setResetMessage] = useState("")

  if (!loading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")
    setResetMessage("")
    setSubmitting(true)
    try {
      await login(email, password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err?.message || "Gagal melakukan login.")
    } finally {
      setSubmitting(false)
    }
  }

  const handleForgotPassword = async (event) => {
    event.preventDefault()
    setError("")
    setResetMessage("")

    if (!hasSupabaseConfig || !supabase) {
      setError("Konfigurasi Supabase belum tersedia.")
      return
    }

    const cleanEmail = String(email || "").trim()
    if (!cleanEmail) {
      setError("Masukkan email admin terlebih dahulu.")
      return
    }

    setSubmitting(true)
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (resetError) throw resetError
      setResetMessage(
        "Link reset password sudah dikirim. Cek inbox atau folder spam email Anda, lalu klik link tersebut untuk mengatur password baru."
      )
    } catch (err) {
      setError(err?.message || "Gagal mengirim email reset password.")
    } finally {
      setSubmitting(false)
    }
  }

  const toggleForgotMode = (nextMode) => {
    setForgotMode(nextMode)
    setError("")
    setResetMessage("")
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
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-cyan-200">
              {forgotMode ? <KeyRound size={20} /> : <ShieldCheck size={20} />}
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                {forgotMode ? "Reset Password" : "Admin Login"}
              </h1>
              <p className="text-xs text-slate-400">
                {forgotMode
                  ? "Masukkan email admin untuk menerima link reset password."
                  : "Masuk dengan akun Supabase Admin untuk mengelola portofolio."}
              </p>
            </div>
          </div>

          {!hasSupabaseConfig && (
            <div className="mb-5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs text-amber-200">
              Konfigurasi Supabase belum ditemukan. Pastikan <code>VITE_SUPABASE_URL</code> dan{" "}
              <code>VITE_SUPABASE_ANON_KEY</code> sudah diisi di file <code>.env</code>.
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs text-rose-200">
              {error}
            </div>
          )}

          {resetMessage && (
            <div className="mb-5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-200">
              {resetMessage}
            </div>
          )}

          {forgotMode ? (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label
                  htmlFor="reset-email"
                  className="mb-1.5 block text-xs font-medium tracking-wider text-slate-300 uppercase"
                >
                  Email Admin
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="reset-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@email.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/60 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || loading || !hasSupabaseConfig}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <KeyRound size={16} />
                {submitting ? "Mengirim..." : "Kirim Link Reset"}
              </button>

              <button
                type="button"
                onClick={() => toggleForgotMode(false)}
                className="w-full text-center text-xs text-slate-400 transition hover:text-white"
              >
                Kembali ke Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-xs font-medium tracking-wider text-slate-300 uppercase"
                >
                  Email Admin
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@email.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-medium tracking-wider text-slate-300 uppercase"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => toggleForgotMode(true)}
                    className="text-xs text-cyan-300/80 transition hover:text-cyan-200"
                  >
                    Lupa password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pr-11 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300/60 focus:outline-none"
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
                disabled={submitting || loading || !hasSupabaseConfig}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LogIn size={16} />
                {submitting ? "Memproses..." : "Masuk ke Dashboard"}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  )
}