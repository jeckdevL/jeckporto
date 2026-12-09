import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { profile as local } from "../data/profile"
import { supabase } from "../lib/supabase"

const C = createContext(null)
const defaults = { skillsHeading: "The stack behind the work.", skillsDescription: "Dari pengembangan web full-stack dan basis data hingga administrasi Linux, jaringan, dan keamanan siber.", contactHeadline: "BUILD. EXPLORE. SECURE", contactSubtext: "Turning ideas into reliable digital systems." }
const groups = (rows) => { if (!rows?.length) return local.skills; if (rows.some((r) => Array.isArray(r.items))) return rows.map((r, i) => ({ key: r.key || `group_${r.id || i}`, title: r.title || r.category || "Skills", items: r.items || [] })); const out = {}; rows.forEach((r) => { const title = r.category || "Technical Skills", key = title.toLowerCase().replace(/[^a-z]+/g, "_"); out[key] ??= { key, title, items: [] }; const name = r.name || r.skill || r.title; if (name) out[key].items.push(name) }); return Object.values(out) }
const project = (r, i) => ({ ...r, number: r.number || String(i + 1).padStart(2, "0"), tech: Array.isArray(r.tech) ? r.tech : Array.isArray(r.tech_stack) ? r.tech_stack : [] })
const initiative = (r = {}) => ({ ...r, name: r.title || r.name || "", tagline: r.tagline || (r.role ? `${r.role}${r.period ? ` · ${r.period}` : ""}` : "") })
const cleanFields = (fields = {}) => Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== undefined).map(([key, value]) => [key, value === "" ? null : value]))
const profileFields = (fields, row) => { const payload = cleanFields({ ...fields, id: undefined }); if (!row) return payload; return Object.fromEntries(Object.entries(payload).filter(([key]) => Object.prototype.hasOwnProperty.call(row, key))) }
const projectFields = (fields = {}) => ({
  ...cleanFields(fields),
  description: typeof fields.description === "string" ? fields.description.trim() : "",
  tech_stack: Array.isArray(fields.tech_stack)
    ? fields.tech_stack
    : String(fields.tech_stack ?? "").split(",").map((x) => x.trim()).filter(Boolean),
  demo_url: typeof fields.demo_url === "string" ? fields.demo_url.trim() : "",
  repo_url: typeof fields.repo_url === "string" ? fields.repo_url.trim() : "",
  image_url: typeof fields.image_url === "string" ? fields.image_url.trim() : "",
})
const projectUpdateFields = (fields = {}) => ({
  title: fields.title,
  description: fields.description,
  tech_stack: fields.tech_stack,
  demo_url: fields.demo_url,
  repo_url: fields.repo_url,
  image_url: fields.image_url,
})
const initiativeUpdateFields = (fields = {}) => ({
  title: fields.title,
  role: fields.role,
  period: fields.period,
  tagline: fields.tagline,
  description: fields.description,
})
const trimNullable = (fields) => Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, typeof value === "string" ? value.trim() || null : value]))

const validId = (id) => id !== undefined && id !== null && id !== ""
const list = (value, fallback) => Array.isArray(value) ? value : value ? String(value).split(/\n{2,}|\r?\n/).map((x) => x.trim()).filter(Boolean) : fallback

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(local), [rawSkills, setRawSkills] = useState([]), [profileRow, setProfileRow] = useState(null), [projects, setProjects] = useState([]), [initiatives, setInitiatives] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState(null)
  const load = useCallback(async () => {
    if (!supabase) { setLoading(false); return }
    try {
      const [s, p, pr, it] = await Promise.all([supabase.from("skills").select("*").order("id"), supabase.from("profile").select("*").eq("id", 1).maybeSingle(), supabase.from("projects").select("*").order("id"), supabase.from("initiatives").select("*").order("id")])
      const row = p.data, skills = s.data || [], ps = (pr.data || []).map(project), is = (it.data || []).map(initiative)
      setProfileRow(row); setRawSkills(skills); setProjects(ps); setInitiatives(is)
      setProfile({ ...local, ...defaults, skills: groups(skills), projects: ps, initiative: is[0] || null, name: row?.hero_title || local.name, roles: row?.hero_subtitle ? [row.hero_subtitle] : local.roles, description: row?.hero_description || local.description, image: row?.photo_url || row?.image || local.image, photo_url: row?.photo_url || row?.image || local.image, headline: row?.profile_role_subtitle || local.headline, aboutHeadline: row?.about_headline || "Meaningful code for real problems.", email: row?.contact_email || local.email, location: row?.contact_location || row?.location || local.location, education: row?.education || local.education, github: row?.github_url || local.github, linkedin: row?.linkedin_url || local.linkedin, instagram: row?.instagram_url || local.instagram, about: list(row?.about_me || row?.about, local.about), interests: list(row?.interests, local.interests), vision: row?.vision || row?.personal_vision || local.vision, quote: row?.note_quote || row?.quote || local.quote, verse: row?.note_author || row?.verse, tagline: row?.contact_headline || defaults.contactHeadline, taglineSub: row?.contact_subtext || defaults.contactSubtext, skillsHeading: row?.skills_heading || defaults.skillsHeading, skillsDescription: row?.skills_description || defaults.skillsDescription })
      setError([s, p, pr, it].find((x) => x.error)?.error?.message || null)
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }, [])
  useEffect(() => { load() }, [load])
  const updateProfile = useCallback(async (fields) => { if (!supabase) throw Error("Supabase belum dikonfigurasi."); const payload = profileFields(fields, profileRow); const q = profileRow ? supabase.from("profile").update(payload).eq("id", 1).select() : supabase.from("profile").upsert({ id: 1, ...payload }).select(); const { error: saveError } = await q; if (saveError) throw Error(`Gagal menyimpan profile: ${saveError.message}`); await load() }, [load, profileRow])
  const crud = (table, method) => useCallback(async (...args) => { if (!supabase) throw Error("Supabase belum dikonfigurasi."); const isInsert = method === "insert"; const id = isInsert ? null : args[0]; const fields = isInsert ? args[0] : args[1]; if (!isInsert && !validId(id)) throw Error(`ID ${table} tidak valid.`); const title = typeof fields?.title === "string" ? fields.title.trim() : ""; if (isInsert && !title) throw Error("Title wajib diisi."); const normalized = { ...fields, title: title || fields?.title }; const payload = isInsert ? (table === "initiatives" ? { ...cleanFields({ ...normalized, tagline: typeof normalized.tagline === "string" ? normalized.tagline.trim() || null : normalized.tagline }), description: typeof normalized.description === "string" ? normalized.description.trim() : "" } : table === "projects" ? projectFields(normalized) : cleanFields(normalized)) : table === "projects" ? trimNullable(projectUpdateFields(normalized)) : table === "initiatives" ? trimNullable(initiativeUpdateFields(normalized)) : cleanFields(normalized); if (isInsert) payload.title = title; const q = isInsert ? supabase.from(table).insert([payload]).select() : supabase.from(table)[method](payload).eq("id", id).select(); const { error: saveError } = await q; if (saveError) throw Error(`Gagal memperbarui ${table}: ${saveError.message}`); await load() }, [load])
  const skillCrud = useCallback(async (method, id, fields) => { if (!supabase) throw Error("Supabase belum dikonfigurasi."); const payload = cleanFields(fields); let query = method === "insert" ? supabase.from("skills").insert([payload]) : supabase.from("skills").update(payload).eq("id", id); let { error: saveError } = await query; if (saveError && Object.prototype.hasOwnProperty.call(payload, "category") && /category/i.test(saveError.message)) { query = method === "insert" ? supabase.from("skills").insert([{ name: payload.name }]) : supabase.from("skills").update({ name: payload.name }).eq("id", id); saveError = (await query).error } if (saveError) throw Error(`Gagal menyimpan skill: ${saveError.message}`); await load() }, [load])
  const uploadAvatar = useCallback(async (file) => { if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw Error("Foto harus JPG, PNG, atau WEBP."); const ext = file.type.split("/")[1].replace("jpeg", "jpg"), path = `profile-${Date.now()}.${ext}`; const { error: uploadError } = await supabase.storage.from("avatars").upload(path, file, { upsert: true, contentType: file.type }); if (uploadError) throw Error(`Gagal upload foto: ${uploadError.message}`); const url = supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl; await updateProfile({ image: url, photo_url: url }); return url }, [updateProfile])
  const value = { profile, rawSkills, profileRow, projects, initiatives, loading, error, reload: load, updateProfile, uploadAvatar, createProject: crud("projects", "insert"), updateProject: crud("projects", "update"), deleteProject: crud("projects", "delete"), createInitiative: crud("initiatives", "insert"), updateInitiative: crud("initiatives", "update"), deleteInitiative: crud("initiatives", "delete"), createSkill: (fields) => skillCrud("insert", null, fields), updateSkill: (id, fields) => skillCrud("update", id, fields), deleteSkill: async (id) => { if (!supabase) throw Error("Supabase belum dikonfigurasi."); const { error: saveError } = await supabase.from("skills").delete().eq("id", id); if (saveError) throw Error(`Gagal menghapus skill: ${saveError.message}`); await load() } }
  return <C.Provider value={value}>{children}</C.Provider>
}
export const usePortfolio = () => useContext(C) || { profile: local, projects: local.projects, initiatives: [local.initiative], rawSkills: [], loading: false, reload: async () => {} }
