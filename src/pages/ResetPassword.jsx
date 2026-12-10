import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, Save } from "lucide-react"
import { useAdminAuth } from "../context/AdminAuthContext"

export default function ResetPassword() {
  const { isAuthenticated, loading, changePassword, logout } = useAdminAuth()
  const navigate = useNavigate()

  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")
    setSuccess("")

    if (newPassword.length < 6) {
      setError("Password baru minimal 6 karakter.")
      return
    }
    if (newPassword !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.")
      return
    }

    setSaving(true)
    try {
      await changePassword(newPassword)
      setSuccess("Password berhasil diperbarui! Mengarahkan ke halaman Login...")
      await logout()
      setTimeout(() => {
        navigate("/login", { replace: true })
      }, 1200)
    } catch (err) {
      setError(err?.message || "Gagal memperbarui password.")
    } finally {
      setSaving(false)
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
          to="/login"
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium tracking-wider text-slate-400 uppercase hover:text-white"
        >
          <ArrowLeft size={15} /> Kembali ke Login
        </Link>

        <section className="glass rounded-2xl p-7 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-cyan-200">
              <KeyRound size={20} />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">Set New Password</h1>
              <p className="text-xs text-slate-400">
                Masukkan password baru untuk akun admin Anda.
              </p>
            </div>
          </div>

          {loading ? (
            <p className="py-4 text-center text-sm text-slate-400">
              Memverifikasi link reset password...
            </p>
          ) : !isAuthenticated && !success ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs text-rose-200">
                Link reset password tidak valid atau sudah kedaluwarsa. Silakan minta link baru dari
                halaman login.
              </div>
              <Link
                to="/login"
                className="inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-cyan-100"
              >
                Ke Halaman Login
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-5 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs text-rose-200">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-200">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="reset-new-password"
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
                      id="reset-new-password"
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
                    htmlFor="reset-confirm-password"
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
                      id="reset-confirm-password"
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
                  disabled={saving || Boolean(success)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Save size={16} />
                  {saving ? "Menyimpan..." : "Simpan Password Baru"}
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </main>
  )
}