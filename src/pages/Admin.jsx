import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, LogOut, RefreshCw, Save, Shield, Trash2 } from "lucide-react"
import { useAdminAuth } from "../context/AdminAuthContext"
import { usePortfolio } from "../context/PortfolioContext"
import SkillsManager from "../components/admin/SkillsManager"
import AvatarUploader from "../components/admin/AvatarUploader"
import { hasSupabaseConfig } from "../lib/supabase"
import { portfolioAudio } from "../lib/portfolioAudio"

const input = "w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-200/60 focus:outline-none"
function Field({ label, multiline, ...props }) { return <label className="block"><span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</span>{multiline ? <textarea {...props} className={input} /> : <input {...props} className={input} />}</label> }
const values = (p) => ({ hero_title:p.name, hero_subtitle:p.roles?.[0], hero_description:p.description, profile_role_subtitle:p.headline, about_headline:p.aboutHeadline, about_me:(p.about||[]).join("\n\n"), location:p.location, education:p.education, github_url:p.github, contact_email:p.email, contact_location:p.location, linkedin_url:p.linkedin, instagram_url:p.instagram, interests:(p.interests||[]).join("\n"), vision:p.vision, note_quote:p.quote, note_author:p.verse, skills_heading:p.skillsHeading, skills_description:p.skillsDescription, contact_headline:p.contactHeadline, contact_subtext:p.contactSubtext })
function ProfileTab({ profile, row, save, notify }) { const [v,setV]=useState(values(profile)); const set=(k,x)=>setV({...v,[k]:x}); const submit=e=>{e.preventDefault(); save({...v,about_me:v.about_me.split(/\n{2,}/).map(x=>x.trim()).filter(Boolean),interests:v.interests.split(/\n|,/).map(x=>x.trim()).filter(Boolean),location:v.location,contact_location:v.contact_location||v.location,note_to_myself:v.note_quote,about:v.about_me,photo_url:v.image})}; return <div className="space-y-6"><form onSubmit={submit} className="grid gap-4 md:grid-cols-2">{Object.entries(v).map(([k,x])=><Field key={k} label={k.replaceAll("_"," ")} value={x||""} onChange={e=>set(k,e.target.value)} multiline={/description|about_me|interests|vision|quote|subtext/.test(k)} />)}<button className="md:col-span-2 inline-flex justify-center gap-2 rounded-lg border border-cyan-200/40 bg-cyan-200/15 px-4 py-3 text-sm font-semibold"><Save size={16}/> Simpan seluruh konten</button></form><AvatarUploader currentImage={profile.image} profileRow={row} onSaved={()=>{}} onNotify={notify}/></div> }
function SkillsTab({ rawSkills, reload, notify, createSkill, updateSkill, deleteSkill }) { return <SkillsManager rawSkills={rawSkills} skillsFromDb={rawSkills.length > 0} onSaved={reload} onNotify={notify} createSkill={createSkill} updateSkill={updateSkill} deleteSkill={deleteSkill}/> }
function Collection({ kind, items, create, update, remove, run }) { const empty=kind==="projects"?{title:"",description:"",tech_stack:"",demo_url:"",repo_url:"",image_url:""}:{title:"",role:"",period:"",description:"",tagline:""}; const [v,setV]=useState(empty),[editingId,setEditingId]=useState(null); const reset=()=>{setV({...empty});setEditingId(null)}; const submit=async e=>{e.preventDefault();const title=v.title.trim();if(!title){run(Promise.reject(new Error("Title wajib diisi.")));return}const data=kind==="projects"?{title,description:v.description?.trim()||"",tech_stack:v.tech_stack?.split(",").map(x=>x.trim()).filter(Boolean)||[],demo_url:v.demo_url?.trim()||"",repo_url:v.repo_url?.trim()||"",image_url:v.image_url?.trim()||""}:{title,role:v.role,period:v.period,tagline:v.tagline,description:v.description};run((async()=>{await (editingId?update(editingId,data):create(data));reset()})()) }; return <div className="space-y-5"><form onSubmit={submit} className="grid gap-3 rounded-xl border border-white/10 bg-black/30 p-4 md:grid-cols-2">{Object.entries(v).map(([k,x])=><Field key={k} label={k.replaceAll("_"," ")} value={x ?? ""} onChange={e=>setV({...v,[k]:e.target.value})} multiline={k==="description"} required={k==="title"}/>)}<button className="md:col-span-2 rounded-lg border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm">{editingId?"Update":"Tambah"} {kind}</button>{editingId&&<button type="button" onClick={reset} className="md:col-span-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm text-slate-300">Batal / Cancel Edit</button>}</form>{items.map(item=><article key={item.id||item.name} className="flex justify-between gap-4 rounded-xl border border-white/10 bg-black/30 p-4"><div><b>{item.title||item.name}</b><p className="mt-2 text-sm text-slate-400">{item.description}</p></div><div className="flex gap-3"><button type="button" className="text-xs text-cyan-200" onClick={()=>{if(kind==="projects"){setEditingId(item.id);setV({title:item.title ?? "",description:item.description ?? "",tech_stack:Array.isArray(item.tech_stack)?item.tech_stack.join(", "):item.tech_stack ?? "",demo_url:item.demo_url ?? "",repo_url:item.repo_url ?? "",image_url:item.image_url ?? ""})}else{setEditingId(item.id);setV({title:item.title||"",role:item.role||"",period:item.period||"",tagline:item.tagline||"",description:item.description||""})}}}>Edit</button><button type="button" className="text-red-300 disabled:opacity-50" disabled={item?.id === undefined || item?.id === null} onClick={()=>run(remove(item.id))}><Trash2 size={15}/></button></div></article>)}</div> }

function AudioTab({ notify }) {
  const [bgm, setBgm] = useState(() => portfolioAudio.getBgmState())
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")

  useEffect(() => {
    return portfolioAudio.subscribeBgm((next) => setBgm(next))
  }, [])

  const sync = () => setBgm(portfolioAudio.getBgmState())

  const handleAdd = (e) => {
    e.preventDefault()
    try {
      const created = portfolioAudio.addTrack({ title, url })
      portfolioAudio.selectTrack(created.id, { autoPlay: true })
      setTitle("")
      setUrl("")
      sync()
      notify?.("success", "Lagu ditambahkan & diputar untuk test.")
    } catch (err) {
      notify?.("error", err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/30 p-4">
        <div>
          <h2 className="text-sm font-semibold text-white">Background Music (BGM)</h2>
          <p className="text-xs text-slate-400">
            Suara: <span className="text-cyan-200">{bgm.enabled ? "ON" : "OFF"}</span>
            {bgm.activeTrack ? ` · Lagu aktif: ${bgm.activeTrack.title}` : " · Belum ada lagu"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            portfolioAudio.toggleBgm()
            sync()
          }}
          className="rounded-lg border border-cyan-200/40 bg-cyan-200/15 px-4 py-2 text-xs font-semibold text-cyan-100"
        >
          {bgm.enabled ? "Matikan BGM (OFF)" : "Nyalakan BGM (ON)"}
        </button>
      </div>

      <form onSubmit={handleAdd} className="grid gap-3 rounded-xl border border-white/10 bg-black/30 p-4 md:grid-cols-2">
        <Field
          label="Judul Lagu"
          placeholder="Contoh: Synthwave Focus"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Field
          label="URL Lagu (MP3 / OGG / WAV)"
          placeholder="https://.../song.mp3 atau /audio/song.mp3"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <button
          type="submit"
          className="md:col-span-2 rounded-lg border border-cyan-200/40 bg-cyan-200/15 px-4 py-2.5 text-sm font-semibold"
        >
          + Tambah & Test Lagu
        </button>
      </form>

      <div className="space-y-3">
        {bgm.tracks.length === 0 ? (
          <p className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-slate-400">
            Belum ada lagu. Masukkan URL audio di atas untuk mulai mengetes.
          </p>
        ) : (
          bgm.tracks.map((track) => {
            const isSelected = track.id === bgm.activeTrackId
            return (
              <div
                key={track.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <b className="truncate text-sm text-white">{track.title}</b>
                    {isSelected && (
                      <span className="rounded-full bg-cyan-200/20 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-200">
                        Aktif
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-slate-400">{track.url}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      portfolioAudio.selectTrack(track.id, { autoPlay: true })
                      sync()
                    }}
                    className="rounded-lg border border-cyan-200/30 bg-cyan-200/10 px-3 py-1.5 text-xs text-cyan-100"
                  >
                    Pakai & Test
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      portfolioAudio.removeTrack(track.id)
                      sync()
                    }}
                    className="rounded-lg border border-red-400/30 p-1.5 text-red-300"
                    aria-label="Hapus lagu"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default function Admin(){const {admin,logout}=useAdminAuth();const p=usePortfolio();const [tab,setTab]=useState("profile"),[msg,setMsg]=useState("");const nav=useNavigate();const run=x=>Promise.resolve(x).then(()=>setMsg("Perubahan berhasil disimpan.")).catch(e=>setMsg(e.message));const notify=(_,text)=>text&&setMsg(text);return <main data-no-cursor className="min-h-screen bg-[#050505] px-5 py-10 text-white md:px-8"><div className="mx-auto max-w-6xl space-y-6"><header className="glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6"><div><div className="flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-200"><Shield size={15}/> Admin Dashboard</div><h1 className="mt-2 text-2xl font-bold">Kelola Portofolio</h1><p className="text-xs text-slate-400">{admin?.username}</p></div><div className="flex gap-2"><button onClick={p.reload} className="rounded-lg border border-white/15 p-2"><RefreshCw size={16}/></button><Link to="/" className="rounded-lg border border-white/15 p-2"><ArrowLeft size={16}/></Link><button onClick={()=>{logout();nav("/login")}} className="rounded-lg border border-red-400/30 p-2"><LogOut size={16}/></button></div></header>{!hasSupabaseConfig&&<div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">Supabase belum dikonfigurasi.</div>}{msg&&<div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-3 text-sm text-cyan-100">{msg}</div>}<nav className="flex gap-2 overflow-x-auto rounded-xl border border-white/10 bg-white/[.03] p-2">{[["profile","Profile, About & Contact"],["skills","Skills"],["projects","Projects"],["initiatives","Initiatives"],["audio","Music / BGM"]].map(([id,label])=><button key={id} onClick={()=>setTab(id)} className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold ${tab===id?"bg-cyan-200/20 text-cyan-100":"text-slate-400"}`}>{label}</button>)}</nav><section className="glass rounded-2xl p-5 md:p-7">{tab==="profile"&&<ProfileTab profile={p.profile} row={p.profileRow} save={v=>run(p.updateProfile(v))} notify={notify}/>} {tab==="skills"&&<SkillsTab rawSkills={p.rawSkills} reload={p.reload} notify={notify} createSkill={p.createSkill} updateSkill={p.updateSkill} deleteSkill={p.deleteSkill}/>} {tab==="projects"&&<Collection kind="projects" items={p.projects} create={p.createProject} update={p.updateProject} remove={p.deleteProject} run={run}/>} {tab==="initiatives"&&<Collection kind="initiatives" items={p.initiatives} create={p.createInitiative} update={p.updateInitiative} remove={p.deleteInitiative} run={run}/>} {tab==="audio"&&<AudioTab notify={notify}/>}</section></div></main>}