import { useEffect, useState } from "react"
import { Save, User } from "lucide-react"
import AvatarUploader from "./AvatarUploader"
import { Field, SectionCardHeader, parseTextList, pick } from "./AdminFields"

const getInitial = (p, row = {}) => {
  const aboutList = parseTextList(pick(p?.about, row?.about_me, p?.about_me))
  const interestList = parseTextList(pick(p?.interests, row?.interests))

  return {
    about_headline: pick(p?.aboutHeadline, p?.about_headline, row?.about_headline),
    about_me: aboutList.join("\n\n"),
    interests: interestList.join("\n"),
    education: pick(p?.education, row?.education),
    vision: pick(p?.vision, row?.vision),
  }
}

export default function AboutEditor({ profile, row, onSave, notify, busy }) {
  const [form, setForm] = useState(() => getInitial(profile, row))

  useEffect(() => {
    setForm(getInitial(profile, row))
  }, [profile, row])

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const parsedAbout = form.about_me
      .split(/\n{2,}/)
      .map((x) => x.trim())
      .filter(Boolean)
    const parsedInterests = form.interests
      .split(/\n|,/)
      .map((x) => x.trim())
      .filter(Boolean)

    onSave({
      about_headline: form.about_headline,
      about_me: parsedAbout,
      about: parsedAbout,
      interests: parsedInterests,
      education: form.education,
      vision: form.vision,
    })
  }

  return (
    <div className="space-y-8">
      <div>
        <SectionCardHeader
          icon={User}
          title="About Section"
          subtitle="Cerita singkat, minat, pendidikan, dan visi personal"
        />
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <Field
            label="About Headline"
            value={form.about_headline}
            onChange={set("about_headline")}
          />
          <Field label="Pendidikan" value={form.education} onChange={set("education")} />
          <Field
            label="Tentang Saya (About Me)"
            hint="Pisahkan paragraf dengan 1 baris kosong"
            multiline
            rows={7}
            value={form.about_me}
            onChange={set("about_me")}
            className="md:col-span-2"
          />
          <Field
            label="Interests"
            hint="Pisahkan per baris atau koma"
            multiline
            rows={4}
            value={form.interests}
            onChange={set("interests")}
          />
          <Field
            label="Personal Vision"
            multiline
            rows={4}
            value={form.vision}
            onChange={set("vision")}
          />

          <button
            type="submit"
            disabled={busy}
            className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-200/25 disabled:opacity-50"
          >
            <Save size={16} />
            {busy ? "Menyimpan..." : "Simpan About"}
          </button>
        </form>
      </div>

      <AvatarUploader
        currentImage={profile?.image}
        profileRow={row}
        onSaved={() => {}}
        onNotify={notify}
      />
    </div>
  )
}