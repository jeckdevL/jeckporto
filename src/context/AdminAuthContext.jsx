import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { supabase, hasSupabaseConfig } from "../lib/supabase"

const AdminAuthContext = createContext(null)

function mapUser(user) {
  if (!user) return null
  return {
    id: user.id,
    email: user.email,
    username: user.email,
  }
}

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!hasSupabaseConfig || !supabase) {
      setLoading(false)
      return
    }

    let mounted = true

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return
      setAdmin(mapUser(data?.session?.user ?? null))
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAdmin(mapUser(session?.user ?? null))
      setLoading(false)
    })

    return () => {
      mounted = false
      listener?.subscription?.unsubscribe()
    }
  }, [])

  const login = useCallback(async (email, password) => {
    if (!hasSupabaseConfig || !supabase) {
      throw new Error(
        "Konfigurasi Supabase belum tersedia. Periksa VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di file .env."
      )
    }

    const cleanEmail = String(email || "").trim()
    const rawPassword = String(password || "")

    if (!cleanEmail || !rawPassword) {
      throw new Error("Email dan password wajib diisi.")
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password: rawPassword,
    })

    if (error) {
      throw new Error("Email atau password salah.")
    }

    const mapped = mapUser(data?.user ?? null)
    setAdmin(mapped)
    return mapped
  }, [])

  const logout = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut()
    }
    setAdmin(null)
  }, [])

  const changePassword = useCallback(async (newPassword) => {
    if (!hasSupabaseConfig || !supabase) {
      throw new Error("Supabase belum dikonfigurasi.")
    }
    const cleanPassword = String(newPassword || "")
    if (cleanPassword.length < 6) {
      throw new Error("Password baru minimal 6 karakter.")
    }
    const { error } = await supabase.auth.updateUser({ password: cleanPassword })
    if (error) {
      throw new Error(`Gagal mengganti password: ${error.message}`)
    }
  }, [])

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        loading,
        isAuthenticated: Boolean(admin),
        login,
        logout,
        changePassword,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) {
    throw new Error("useAdminAuth harus digunakan di dalam AdminAuthProvider.")
  }
  return ctx
}