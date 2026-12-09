import { useEffect, useState } from "react"
import { ImagePlus, Upload } from "lucide-react"
import { hasSupabaseConfig, supabase } from "../../lib/supabase"
import { saveProfileFields } from "./profileHelpers"

export default function AvatarUploader({ currentImage, profileRow, onSaved, onNotify }) {
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState("")
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview)
    }
  }, [avatarPreview])

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
      onNotify("error", "File yang dipilih harus berupa gambar (image/*).")
      event.target.value = ""
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      onNotify("error", "Ukuran gambar maksimal 5 MB.")
      event.target.value = ""
      return
    }

    if (avatarPreview) URL.revokeObjectURL(avatarPreview)
    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
    onNotify(null)
  }

  const handleUpload = async (event) => {
    event.preventDefault()
    if (!supabase || !avatarFile) {
      onNotify("error", "Pilih file gambar terlebih dahulu.")
      return
    }

    setBusy(true)
    onNotify(null)
    try {
      const rawExt = avatarFile.name.split(".").pop()?.toLowerCase() || "jpg"
      const safeExt = rawExt.replace(/[^a-z0-9]/g, "") || "jpg"
      const filePath = `profile-${Date.now()}.${safeExt}`

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, avatarFile, { cacheControl: "3600", upsert: true })

      if (uploadError) throw new Error(uploadError.message)

      const { data: publicData } = supabase.storage.from("avatars").getPublicUrl(filePath)
      const publicUrl = publicData?.publicUrl
      if (!publicUrl) {
        throw new Error("URL publik gambar tidak ditemukan dari Supabase Storage.")
      }

      const { error: saveError } = await saveProfileFields(profileRow, { image: publicUrl, photo_url: publicUrl })
      if (saveError) {
        throw new Error(`Gagal menyimpan URL foto ke tabel profile: ${saveError.message}`)
      }

      if (avatarPreview) URL.revokeObjectURL(avatarPreview)
      setAvatarFile(null)
      setAvatarPreview("")
      await onSaved()
      onNotify("success", "Foto profil berhasil diunggah dan diperbarui.")
    } catch (err) {
      onNotify("error", `Gagal mengganti foto profil: ${err?.message || "Terjadi kesalahan."}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="glass rounded-2xl p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-cyan-200">
          <ImagePlus size={18} />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Ganti Foto Profil</h2>
          <p className="text-xs text-slate-400">
            Upload ke bucket <code>avatars</code> &amp; simpan ke tabel <code>profile</code>
          </p>
        </div>
      </div>

      <div className="mb-5 flex items-center gap-4">
        <img
          src={avatarPreview || currentImage || "/profile.jpg"}
          alt="Preview foto profil"
          className="h-20 w-20 rounded-full border-2 border-white/15 object-cover object-top"
        />
        <div className="min-w-0 text-xs text-slate-400">
          <p className="font-medium text-slate-200">
            {avatarPreview ? "Preview gambar baru" : "Foto profil saat ini"}
          </p>
          <p className="mt-1 truncate">{avatarFile ? avatarFile.name : currentImage}</p>
        </div>
      </div>

      <form onSubmit={handleUpload} className="space-y-4">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/40 px-4 py-5 text-center transition-colors hover:border-cyan-200/50 hover:bg-white/[0.03]">
          <Upload size={20} className="mb-2 text-cyan-200" />
          <span className="text-xs font-medium text-slate-200">
            {avatarFile ? avatarFile.name : "Pilih file gambar (JPG, PNG, WEBP)"}
          </span>
          <span className="mt-1 text-[11px] text-slate-500">Maksimal 5 MB</span>
          <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
        </label>

        <button
          type="submit"
          disabled={busy || !avatarFile || !hasSupabaseConfig}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:border-cyan-200/70 hover:bg-cyan-200/25 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Upload size={16} />
          {busy ? "Mengunggah..." : "Upload & Simpan Foto"}
        </button>
      </form>
    </section>
  )
}
