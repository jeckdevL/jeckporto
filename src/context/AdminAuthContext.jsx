import { createContext, useCallback, useContext, useState } from "react"
import bcrypt from "bcryptjs"
import { supabase, hasSupabaseConfig } from "../lib/supabase"

const SESSION_KEY = "jeckdevl_admin_session"
const AdminAuthContext = createContext(null)

function readStoredSession() {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && parsed.username && parsed.id !== undefined) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => readStoredSession())

  const login = useCallback(async (username, password) => {
    if (!hasSupabaseConfig || !supabase) {
      throw new Error(
        "Konfigurasi Supabase belum tersedia. Periksa VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di file .env."
      )
    }

    const cleanUsername = String(username || "").trim()
    const rawPassword = String(password || "")

    if (!cleanUsername || !rawPassword) {
      throw new Error("Username dan password wajib diisi.")
    }

    const { data, error } = await supabase
      .from("admins")
      .select("id, username, password_hash")
      .eq("username", cleanUsername)
      .maybeSingle()

    if (error) {
      throw new Error(`Gagal mengakses tabel admins: ${error.message}`)
    }

    if (!data || !data.password_hash) {
      throw new Error("Username atau password salah.")
    }

    const isMatch = await bcrypt.compare(rawPassword, data.password_hash)
    if (!isMatch) {
      throw new Error("Username atau password salah.")
    }

    const session = {
      id: data.id,
      username: data.username,
      loggedInAt: new Date().toISOString(),
    }

    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setAdmin(session)
    return session
  }, [])

  const logout = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_KEY)
    }
    setAdmin(null)
  }, [])

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        isAuthenticated: Boolean(admin),
        login,
        logout,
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
