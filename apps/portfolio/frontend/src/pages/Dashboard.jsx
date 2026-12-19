import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import Logo from '../components/ui/Logo'
import CubeVideosAdmin from '../components/admin/CubeVideosAdmin'
import SpacesAdmin from '../components/admin/SpacesAdmin'
import {
  getProjects, createProject, deleteProject,
  getServices, createService, deleteService,
  uploadFile, getUploadUrl,
} from '../services/api'

const tabs = [
  { id:'spaces',   label:'Accès espaces', icon:'🔒' },
  { id:'projects', label:'Projets', icon:'📁' },
  { id:'services', label:'Services', icon:'⚡' },
  { id:'cube',     label:'Vidéos 3D', icon:'🎬' },
  { id:'upload',   label:'Upload',   icon:'📤' },
]

const Field = ({ label, children }) => (
  <div>
    <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--slate)' }}>{label}</label>
    {children}
  </div>
)

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('projects')

  const [projects, setProjects]   = useState([])
  const [loadPrj, setLoadPrj]     = useState(true)
  const [addingPrj, setAddingPrj] = useState(false)
  const [prjForm, setPrjForm]     = useState({ title:'', description:'', tech_stack:'', github_link:'', demo_link:'', image:'', pdf_file:'' })

  const [services, setServices]   = useState([])
  const [loadSvc, setLoadSvc]     = useState(true)
  const [addingSvc, setAddingSvc] = useState(false)
  const [svcForm, setSvcForm]     = useState({ title:'', description:'', price:'' })

  const [uploading, setUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState(null)
  const [dragOver, setDragOver]   = useState(false)
  const fileRef = useRef()

  useEffect(() => { fetchProjects(); fetchServices() }, [])

  const fetchProjects = () => {
    setLoadPrj(true)
    getProjects().then(r => setProjects(r.data)).catch(() => toast.error('Erreur projets')).finally(() => setLoadPrj(false))
  }
  const fetchServices = () => {
    setLoadSvc(true)
    getServices().then(r => setServices(r.data)).catch(() => toast.error('Erreur services')).finally(() => setLoadSvc(false))
  }

  const handleAddProject = async (e) => {
    e.preventDefault(); setAddingPrj(true)
    try {
      await createProject({ ...prjForm, tech_stack: prjForm.tech_stack.split(',').map(s=>s.trim()).filter(Boolean) })
      toast.success('Projet ajouté !')
      setPrjForm({ title:'', description:'', tech_stack:'', github_link:'', demo_link:'', image:'', pdf_file:'' })
      fetchProjects()
    } catch { toast.error('Erreur ajout projet') } finally { setAddingPrj(false) }
  }

  const handleDeleteProject = async (id) => {
    if (!confirm('Supprimer ce projet ?')) return
    try { await deleteProject(id); toast.success('Projet supprimé'); fetchProjects() }
    catch { toast.error('Erreur suppression') }
  }

  const handleAddService = async (e) => {
    e.preventDefault(); setAddingSvc(true)
    try {
      await createService({ ...svcForm, price: svcForm.price ? Number(svcForm.price) : null })
      toast.success('Service ajouté !')
      setSvcForm({ title:'', description:'', price:'' })
      fetchServices()
    } catch { toast.error('Erreur ajout service') } finally { setAddingSvc(false) }
  }

  const handleDeleteService = async (id) => {
    if (!confirm('Supprimer ?')) return
    try { await deleteService(id); toast.success('Service supprimé'); fetchServices() }
    catch { toast.error('Erreur suppression') }
  }

  const doUpload = async (file) => {
    if (!file) return
    setUploading(true); setUploadResult(null)
    try {
      const res = await uploadFile(file)
      const url = getUploadUrl(res.data.path)
      setUploadResult({ url, path: res.data.path, name: file.name, mime: res.data.mime, size: res.data.size })
      navigator.clipboard.writeText(res.data.path).catch(() => {})
      toast.success('Fichier uploadé ! Path copié.')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erreur upload')
    } finally { setUploading(false) }
  }

  const handleFileInput = (e) => doUpload(e.target.files[0])
  const handleDrop = (e) => { e.preventDefault(); setDragOver(false); doUpload(e.dataTransfer.files[0]) }

  const inp = "input-field"

  const statCards = [
    { icon:'📁', label:'Projets',  value: projects.length },
    { icon:'⚡', label:'Services', value: services.length },
    { icon:'🛡️', label:'Rôle',    value: 'Admin' },
    { icon:'✉️', label:'Email',   value: user?.email?.split('@')[0] },
  ]

  return (
    <div className="min-h-screen flex" style={{ background:'var(--navy)' }}>
      {/* ── Sidebar ── */}
      <aside className="fixed top-0 left-0 h-full w-64 flex flex-col z-40"
        style={{ background:'var(--navy-surface)', borderRight:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
        <div className="p-5" style={{ borderBottom:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
          <Link to="/"><Logo size="sm" /></Link>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3 px-2" style={{ color:'rgb(var(--gold-rgb) / 0.4)' }}>
            Menu
          </p>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-3"
              style={tab===t.id ? {
                background:'rgb(var(--gold-rgb) / 0.1)', color:'var(--gold)',
                border:'1px solid rgb(var(--gold-rgb) / 0.2)'
              } : { color:'var(--slate)', border:'1px solid transparent' }}
              onMouseEnter={e => tab!==t.id && (e.currentTarget.style.color='var(--white)')}
              onMouseLeave={e => tab!==t.id && (e.currentTarget.style.color='var(--slate)')}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}

          <div className="my-4" style={{ height:'1px', background:'rgb(var(--gold-rgb) / 0.08)' }} />
          <Link to="/" className="px-4 py-3 rounded-xl text-sm flex items-center gap-3 transition-all"
            style={{ color:'var(--slate)' }}
            onMouseEnter={e=>e.currentTarget.style.color='var(--white)'}
            onMouseLeave={e=>e.currentTarget.style.color='var(--slate)'}>
            <span>🌐</span> Voir le site
          </Link>
        </nav>

        <div className="p-4" style={{ borderTop:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
          <div className="rounded-xl p-3 mb-3" style={{ background:'rgb(var(--gold-rgb) / 0.05)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold" style={{ color:'var(--gold)' }}>Administrateur</span>
            </div>
            <p className="text-xs truncate" style={{ color:'var(--slate)' }}>{user?.email}</p>
          </div>
          <button onClick={() => { logout(); navigate('/') }}
            className="w-full py-2.5 text-xs font-semibold rounded-xl transition-all"
            style={{ color:'rgba(248,113,113,0.8)', border:'1px solid rgba(248,113,113,0.15)' }}
            onMouseEnter={e=>{ e.currentTarget.style.background='rgba(248,113,113,0.07)'; e.currentTarget.style.color='rgb(248,113,113)' }}
            onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.color='rgba(248,113,113,0.8)' }}>
            Déconnexion
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="ml-64 flex-1 p-8">
        <div className="max-w-4xl">
          {/* Header */}
          <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} className="mb-8">
            <h1 className="text-2xl font-black" style={{ color:'var(--white)' }}>Dashboard Admin</h1>
            <p className="text-sm mt-1" style={{ color:'var(--slate)' }}>Gestion complète de votre portfolio J3DS</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {statCards.map((s,i) => (
              <motion.div key={s.label} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.08 }}
                className="rounded-xl p-4 flex items-center gap-3"
                style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
                <span className="text-xl">{s.icon}</span>
                <div>
                  <p className="font-black text-lg gradient-text leading-none">{s.value}</p>
                  <p className="text-xs mt-0.5" style={{ color:'var(--slate)' }}>{s.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* ── PROJECTS TAB ── */}
            {tab==='projects' && (
              <motion.div key="projects" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
                className="flex flex-col gap-6">
                {/* Add form */}
                <div className="rounded-2xl p-6" style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
                  <h2 className="font-bold mb-5 flex items-center gap-2" style={{ color:'var(--white)' }}>
                    <span className="w-1 h-5 rounded-full" style={{ background:'var(--gold)' }} />
                    Ajouter un projet
                  </h2>
                  <form onSubmit={handleAddProject} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Titre *">
                      <input required className={inp} placeholder="E-commerce Premium"
                        value={prjForm.title} onChange={e=>setPrjForm({...prjForm,title:e.target.value})} />
                    </Field>
                    <Field label="Technologies (séparées par virgule)">
                      <input className={inp} placeholder="React, Symfony, MySQL"
                        value={prjForm.tech_stack} onChange={e=>setPrjForm({...prjForm,tech_stack:e.target.value})} />
                    </Field>
                    <Field label="Description *">
                      <textarea required rows={2} className={`${inp} resize-none sm:col-span-1`}
                        placeholder="Description du projet..."
                        value={prjForm.description} onChange={e=>setPrjForm({...prjForm,description:e.target.value})} />
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Lien GitHub">
                        <input className={inp} placeholder="https://github.com/..."
                          value={prjForm.github_link} onChange={e=>setPrjForm({...prjForm,github_link:e.target.value})} />
                      </Field>
                      <Field label="Lien Démo">
                        <input className={inp} placeholder="https://demo.exemple.com"
                          value={prjForm.demo_link} onChange={e=>setPrjForm({...prjForm,demo_link:e.target.value})} />
                      </Field>
                    </div>
                    <Field label="Path image (depuis Upload)">
                      <input className={inp} placeholder="/uploads/image-abc.png"
                        value={prjForm.image} onChange={e=>setPrjForm({...prjForm,image:e.target.value})} />
                    </Field>
                    <Field label="Path PDF (depuis Upload)">
                      <input className={inp} placeholder="/uploads/doc-abc.pdf"
                        value={prjForm.pdf_file} onChange={e=>setPrjForm({...prjForm,pdf_file:e.target.value})} />
                    </Field>
                    <button type="submit" disabled={addingPrj}
                      className="sm:col-span-2 py-3 text-sm font-bold rounded-xl btn-gold disabled:opacity-50 transition-all">
                      {addingPrj ? 'Ajout en cours...' : '+ Ajouter le projet'}
                    </button>
                  </form>
                </div>

                {/* List */}
                <div className="rounded-2xl overflow-hidden" style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
                  <div className="p-4 flex items-center justify-between" style={{ borderBottom:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
                    <h2 className="font-bold text-sm" style={{ color:'var(--white)' }}>
                      Projets <span className="ml-2 px-2 py-0.5 rounded-full text-xs" style={{ background:'rgb(var(--gold-rgb) / 0.1)', color:'var(--gold)' }}>{projects.length}</span>
                    </h2>
                    <button onClick={fetchProjects} className="text-xs transition-colors" style={{ color:'var(--slate)' }}
                      onMouseEnter={e=>e.currentTarget.style.color='var(--gold)'}
                      onMouseLeave={e=>e.currentTarget.style.color='var(--slate)'}>
                      ↻ Rafraîchir
                    </button>
                  </div>
                  {loadPrj ? (
                    <div className="p-8 text-center text-sm" style={{ color:'var(--slate)' }}>Chargement...</div>
                  ) : projects.length===0 ? (
                    <div className="p-8 text-center text-sm" style={{ color:'rgb(var(--slate-rgb) / 0.4)' }}>Aucun projet. Ajoutez-en un ci-dessus.</div>
                  ) : (
                    <div>
                      {projects.map(p => (
                        <div key={p.id} className="flex items-center justify-between px-5 py-3.5 transition-colors"
                          style={{ borderBottom:'1px solid rgb(var(--gold-rgb) / 0.05)' }}
                          onMouseEnter={e=>e.currentTarget.style.background='rgb(var(--gold-rgb) / 0.03)'}
                          onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate" style={{ color:'var(--white)' }}>{p.title}</p>
                            <p className="text-xs mt-0.5 truncate" style={{ color:'var(--slate)' }}>{p.tech_stack?.join(', ')}</p>
                          </div>
                          <button onClick={() => handleDeleteProject(p.id)}
                            className="ml-4 px-3 py-1.5 text-xs font-medium rounded-lg flex-shrink-0 transition-all"
                            style={{ color:'rgba(248,113,113,0.7)', border:'1px solid rgba(248,113,113,0.15)' }}
                            onMouseEnter={e=>{ e.currentTarget.style.background='rgba(248,113,113,0.08)'; e.currentTarget.style.color='rgb(248,113,113)' }}
                            onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.color='rgba(248,113,113,0.7)' }}>
                            Supprimer
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ── SERVICES TAB ── */}
            {tab==='services' && (
              <motion.div key="services" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
                className="flex flex-col gap-6">
                <div className="rounded-2xl p-6" style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
                  <h2 className="font-bold mb-5 flex items-center gap-2" style={{ color:'var(--white)' }}>
                    <span className="w-1 h-5 rounded-full" style={{ background:'var(--gold)' }} />
                    Ajouter un service
                  </h2>
                  <form onSubmit={handleAddService} className="flex flex-col gap-4">
                    <Field label="Titre du service *">
                      <input required className={inp} placeholder="Développement Web"
                        value={svcForm.title} onChange={e=>setSvcForm({...svcForm,title:e.target.value})} />
                    </Field>
                    <Field label="Description *">
                      <textarea required rows={2} className={`${inp} resize-none`}
                        value={svcForm.description} onChange={e=>setSvcForm({...svcForm,description:e.target.value})}
                        placeholder="Description du service..." />
                    </Field>
                    <Field label="Prix (€) — laisser vide pour « Sur devis »">
                      <input type="number" min="0" className={inp} placeholder="1500"
                        value={svcForm.price} onChange={e=>setSvcForm({...svcForm,price:e.target.value})} />
                    </Field>
                    <button type="submit" disabled={addingSvc}
                      className="py-3 text-sm font-bold rounded-xl btn-gold disabled:opacity-50">
                      {addingSvc ? 'Ajout...' : '+ Ajouter le service'}
                    </button>
                  </form>
                </div>

                <div className="rounded-2xl overflow-hidden" style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
                  <div className="p-4" style={{ borderBottom:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
                    <h2 className="font-bold text-sm" style={{ color:'var(--white)' }}>
                      Services <span className="ml-2 px-2 py-0.5 rounded-full text-xs" style={{ background:'rgb(var(--gold-rgb) / 0.1)', color:'var(--gold)' }}>{services.length}</span>
                    </h2>
                  </div>
                  {loadSvc ? (
                    <div className="p-8 text-center text-sm" style={{ color:'var(--slate)' }}>Chargement...</div>
                  ) : services.length===0 ? (
                    <div className="p-8 text-center text-sm" style={{ color:'rgb(var(--slate-rgb) / 0.4)' }}>Aucun service.</div>
                  ) : (
                    <div>
                      {services.map(s => (
                        <div key={s.id} className="flex items-center justify-between px-5 py-3.5 transition-colors"
                          style={{ borderBottom:'1px solid rgb(var(--gold-rgb) / 0.05)' }}
                          onMouseEnter={e=>e.currentTarget.style.background='rgb(var(--gold-rgb) / 0.03)'}
                          onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                          <div>
                            <p className="text-sm font-semibold" style={{ color:'var(--white)' }}>{s.title}</p>
                            <p className="text-xs" style={{ color:'var(--slate)' }}>{s.price ? `${s.price} €` : 'Sur devis'}</p>
                          </div>
                          <button onClick={() => handleDeleteService(s.id)}
                            className="ml-4 px-3 py-1.5 text-xs font-medium rounded-lg transition-all"
                            style={{ color:'rgba(248,113,113,0.7)', border:'1px solid rgba(248,113,113,0.15)' }}
                            onMouseEnter={e=>{ e.currentTarget.style.background='rgba(248,113,113,0.08)'; e.currentTarget.style.color='rgb(248,113,113)' }}
                            onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.color='rgba(248,113,113,0.7)' }}>
                            Supprimer
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ── ACCÈS AUX ESPACES ── */}
            {tab==='spaces' && (
              <motion.div key="spaces" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}>
                <SpacesAdmin />
              </motion.div>
            )}

            {/* ── VIDÉOS 3D TAB ── */}
            {tab==='cube' && (
              <motion.div key="cube" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}>
                <CubeVideosAdmin />
              </motion.div>
            )}

            {/* ── UPLOAD TAB ── */}
            {tab==='upload' && (
              <motion.div key="upload" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
                className="flex flex-col gap-6">
                <div className="rounded-2xl p-8" style={{ background:'var(--navy-surface)', border:'1px solid rgb(var(--gold-rgb) / 0.1)' }}>
                  <h2 className="font-bold mb-1 flex items-center gap-2" style={{ color:'var(--white)' }}>
                    <span className="w-1 h-5 rounded-full" style={{ background:'var(--gold)' }} />
                    Upload de fichiers
                  </h2>
                  <p className="text-sm mb-6" style={{ color:'var(--slate)' }}>
                    Images (jpg, png, webp) et PDF — Max 10 Mo
                  </p>

                  {/* Drop zone */}
                  <div
                    onClick={() => !uploading && fileRef.current?.click()}
                    onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    className="rounded-2xl p-12 text-center cursor-pointer transition-all duration-300"
                    style={{
                      border: `2px dashed ${dragOver ? 'var(--gold)' : 'rgb(var(--gold-rgb) / 0.2)'}`,
                      background: dragOver ? 'rgb(var(--gold-rgb) / 0.05)' : 'rgb(var(--navy-rgb) / 0.4)',
                    }}
                    onMouseEnter={e => !uploading && (e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.4)')}
                    onMouseLeave={e => !dragOver && (e.currentTarget.style.borderColor='rgb(var(--gold-rgb) / 0.2)')}>
                    <input ref={fileRef} type="file" accept="image/*,.pdf" className="hidden"
                      onChange={handleFileInput} disabled={uploading} />
                    {uploading ? (
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center"
                          style={{ border:'2px solid rgb(var(--gold-rgb) / 0.2)', borderTopColor:'var(--gold)', animation:'spin 1s linear infinite' }}>
                          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                        </div>
                        <p className="text-sm" style={{ color:'var(--slate)' }}>Upload en cours...</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                          style={{ background:'rgb(var(--gold-rgb) / 0.08)', border:'1px solid rgb(var(--gold-rgb) / 0.18)' }}>
                          📤
                        </div>
                        <div>
                          <p className="font-semibold" style={{ color:'var(--white)' }}>
                            Cliquez ou glissez votre fichier
                          </p>
                          <p className="text-sm mt-1" style={{ color:'var(--slate)' }}>
                            JPG, PNG, WEBP, PDF — max 10 Mo
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Upload result */}
                  <AnimatePresence>
                    {uploadResult && (
                      <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                        className="mt-6 rounded-xl p-5"
                        style={{ background:'rgb(var(--gold-rgb) / 0.05)', border:'1px solid rgb(var(--gold-rgb) / 0.2)' }}>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <p className="text-xs font-bold uppercase tracking-widest" style={{ color:'var(--gold)' }}>
                            Fichier uploadé avec succès
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                          <div><p style={{ color:'var(--slate)' }}>Nom</p><p style={{ color:'var(--white)' }}>{uploadResult.name}</p></div>
                          <div><p style={{ color:'var(--slate)' }}>Type</p><p style={{ color:'var(--white)' }}>{uploadResult.mime}</p></div>
                          <div><p style={{ color:'var(--slate)' }}>Taille</p><p style={{ color:'var(--white)' }}>{(uploadResult.size/1024).toFixed(1)} Ko</p></div>
                          <div><p style={{ color:'var(--slate)' }}>Path</p><p className="font-mono text-xs truncate" style={{ color:'var(--gold)' }}>{uploadResult.path}</p></div>
                        </div>

                        {/* Preview */}
                        {uploadResult.mime.startsWith('image/') && (
                          <img src={uploadResult.url} alt="preview"
                            className="w-full max-h-40 object-cover rounded-lg mb-4"
                            style={{ border:'1px solid rgb(var(--gold-rgb) / 0.15)' }} />
                        )}

                        <div className="flex gap-3">
                          <button onClick={() => { navigator.clipboard.writeText(uploadResult.path); toast.success('Path copié !') }}
                            className="flex-1 py-2.5 text-sm font-bold rounded-xl btn-gold">
                            Copier le path
                          </button>
                          <a href={uploadResult.url} target="_blank" rel="noreferrer"
                            className="px-5 py-2.5 text-sm font-medium rounded-xl transition-all"
                            style={{ border:'1px solid rgb(var(--gold-rgb) / 0.2)', color:'var(--slate-light)' }}>
                            Ouvrir →
                          </a>
                          <button onClick={() => setUploadResult(null)}
                            className="px-4 py-2.5 text-sm rounded-xl transition-all"
                            style={{ border:'1px solid rgba(255,255,255,0.06)', color:'var(--slate)' }}>
                            ✕
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* How-to */}
                <div className="rounded-xl p-5" style={{ background:'var(--navy-card)', border:'1px solid rgb(var(--gold-rgb) / 0.08)' }}>
                  <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color:'var(--gold)' }}>
                    💡 Comment utiliser l'upload
                  </h3>
                  <ol className="flex flex-col gap-2.5">
                    {[
                      ['1', 'Uploadez une image ou un PDF via la zone ci-dessus'],
                      ['2', 'Copiez le path retourné (ex: /uploads/monimage-abc123.jpg)'],
                      ['3', 'Dans l\'onglet Projets, collez ce path dans "Path image" ou "Path PDF"'],
                      ['4', 'Le fichier sera automatiquement servi par le backend Symfony'],
                    ].map(([n, text]) => (
                      <li key={n} className="flex gap-3 text-sm">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5"
                          style={{ background:'rgb(var(--gold-rgb) / 0.1)', color:'var(--gold)' }}>{n}</span>
                        <span style={{ color:'var(--slate)' }}>{text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
