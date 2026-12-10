import { useEffect, useState } from "react"
import { Mail, Save } from "lucide-react"
import { Field, SectionCardHeader, pick } from "./AdminFields"

const getInitial = (p, row = {}) => ({
  contact_headline: pick(p?.contactHeadline, p?.contact_headline, row?.contact_headline),
  contact_subtext: pick(p?.contactSubtext, p?.contact_subtext, row?.contact_subtext),
  contact_email: pick(p?.email, p?.contact_email, row?.contact_email),
  contact_location: pick(p?.contactLocation, p?.location, row?.contact_location),
  github_url: pick(p?.github, p?.github_url, row?.github_url),
  linkedin_url: pick(p?.linkedin, p?.linkedin_url, row?.linkedin_url),
  instagram_url: pick(p?.instagram, p?.instagram_url, row?.instagram_url),
  note_quote: pick(p?.quote, p?.note_quote, p?.note_to_myself, row?.note_quote),
  note_author: pick(p?.verse, p?.note_author, row?.note_author),
  footer_name: pick(p?.footerName, row?.footer_name) || "Isman",
  footer_text: pick(p?.footerText, row?.footer_text) || "React & Motion",
})

export default function ContactEditor({ profile, row, onSave, busy }) {
  const [form, setForm] = useState(() => getInitial(profile, row))

  useEffect(() => {
    setForm(getInitial(profile, row))
  }, [profile, row])

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      ...form,
      note_to_myself: form.note_quote,
    })
  }

  return (
    <div>
      <SectionCardHeader
        icon={Mail}
        title="Contact, Note & Footer"
        subtitle="Atur heading kontak, sosial media, Note To Myself, dan teks Footer"
      />
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <Field
          label="Contact Headline"
          value={form.contact_headline}
          onChange={set("contact_headline")}
        />
        <Field
          label="Contact Subtext"
          value={form.contact_subtext}
          onChange={set("contact_subtext")}
        />
        <Field
          label="Email"
          type="email"
          value={form.contact_email}
          onChange={set("contact_email")}
        />
        <Field
          label="Lokasi Kontak"
          value={form.contact_location}
          onChange={set("contact_location")}
        />
        <Field label="GitHub URL" value={form.github_url} onChange={set("github_url")} />
        <Field label="LinkedIn URL" value={form.linkedin_url} onChange={set("linkedin_url")} />
        <Field
          label="Instagram URL"
          value={form.instagram_url}
          onChange={set("instagram_url")}
          className="md:col-span-2"
        />
        <Field
          label="Quote (A Note To Myself)"
          multiline
          rows={3}
          value={form.note_quote}
          onChange={set("note_quote")}
        />
        <Field
          label="Author / Verse"
          value={form.note_author}
          onChange={set("note_author")}
        />

        <div className="md:col-span-2 mt-2 border-t border-white/10 pt-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-200/80">
            Footer
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Nama Copyright Footer"
              hint="© Tahun [Nama]. All rights reserved."
              value={form.footer_name}
              onChange={set("footer_name")}
            />
            <Field
              label="Teks Built With Footer"
              hint="Built with ♥ [Teks]"
              value={form.footer_text}
              onChange={set("footer_text")}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-200/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-200/25 disabled:opacity-50"
        >
          <Save size={16} />
          {busy ? "Menyimpan..." : "Simpan Contact & Footer"}
        </button>
      </form>
    </div>
  )
}