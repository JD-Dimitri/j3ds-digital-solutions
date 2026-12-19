import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { getCubeVideos, uploadCubeVideo, deleteCubeVideo } from '../../services/api'

// Ordre = indices de faces utilisés par le cube (0..5)
const FACES = [
  { id: 5, name: 'Devant',   hint: 'Vue principale à l’entrée', star: true },
  { id: 0, name: 'Droite',   hint: '' },
  { id: 4, name: 'Derrière', hint: '' },
  { id: 1, name: 'Gauche',   hint: '' },
  { id: 2, name: 'Plafond',  hint: '' },
  { id: 3, name: 'Sol',      hint: '' },
]
const MODES = [
  { id: 'reunion', label: 'La Réunion' },
  { id: 'paris',   label: 'Paris' },
]
const MAX_MB = 150
const CUBE_URL = import.meta.env.VITE_CUBE_URL || '/cube.html'

const fmtSize = (b) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} Mo` : `${Math.max(1, Math.round(b / 1024))} Ko`)

function FaceCard({ face, video, busy, progress, onPick, onDelete }) {
  const input = useRef(null)
  const [over, setOver] = useState(false)

  const take = (file) => { if (file) onPick(file) }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]) }}
      className="rounded-2xl p-4 flex flex-col gap-3"
      style={{
        background: 'var(--navy-surface)',
        border: `1px ${over ? 'solid' : 'dashed'} ${over || face.star ? 'var(--gold)' : 'rgb(var(--gold-rgb) / 0.2)'}`,
      }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
          {face.name}{face.star ? ' ★' : ''}
        </span>
        {video && <span className="text-[10px]" style={{ color: 'var(--slate)' }}>{fmtSize(video.size)}</span>}
      </div>

      <div className="rounded-xl overflow-hidden flex items-center justify-center"
        style={{ background: 'rgb(var(--navy-rgb) / 0.7)', aspectRatio: '1 / 1' }}>
        {video ? (
          <video key={video.url} src={video.url} muted loop playsInline controls
            className="w-full h-full object-cover" />
        ) : (
          <span className="text-xs px-4 text-center" style={{ color: 'var(--slate)' }}>
            Aucune vidéo<br />(couleur de remplacement)
          </span>
        )}
      </div>

      {video && (
        <p className="text-xs truncate" style={{ color: 'var(--slate)' }} title={video.name}>{video.name}</p>
      )}

      {busy ? (
        <div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgb(var(--gold-rgb) / 0.12)' }}>
            <div className="h-full" style={{ width: `${progress}%`, background: 'var(--gold)', transition: 'width .2s' }} />
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--slate)' }}>
            {progress < 100 ? `Envoi… ${progress} %` : 'Enregistrement…'}
          </p>
        </div>
      ) : (
        <div className="flex gap-2">
          <button type="button" onClick={() => input.current?.click()} className="btn-gold flex-1 px-3 py-2 text-xs rounded-lg">
            {video ? 'Remplacer' : 'Ajouter'}
          </button>
          {video && (
            <button type="button" onClick={onDelete}
              className="px-3 py-2 text-xs rounded-lg"
              style={{ color: 'rgba(248,113,113,0.85)', border: '1px solid rgba(248,113,113,0.25)' }}>
              Retirer
            </button>
          )}
        </div>
      )}
      <input ref={input} type="file" accept="video/mp4,video/webm,.mp4,.webm" className="hidden"
        onChange={(e) => { take(e.target.files[0]); e.target.value = '' }} />
    </div>
  )
}

export default function CubeVideosAdmin() {
  const [mode, setMode] = useState('reunion')
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState({})        // { [face]: progress }

  const load = async () => {
    try {
      const { data } = await getCubeVideos()
      setVideos(data)
    } catch {
      toast.error('Impossible de charger les vidéos du cube')
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { load() }, [])

  const find = (face) => videos.find((v) => v.mode === mode && v.face === face)

  const pick = async (face, file) => {
    const okType = ['video/mp4', 'video/webm'].includes(file.type) || /\.(mp4|webm)$/i.test(file.name)
    if (!okType) return toast.error('Format non pris en charge : utilisez MP4 (H.264) ou WebM.')
    if (file.size > MAX_MB * 1048576) return toast.error(`Vidéo trop lourde (max ${MAX_MB} Mo). Compressez-la avant l’envoi.`)

    setBusy((b) => ({ ...b, [face]: 0 }))
    try {
      const { data } = await uploadCubeVideo(mode, face, file, (pct) => setBusy((b) => ({ ...b, [face]: pct })))
      setVideos((list) => [...list.filter((v) => !(v.mode === mode && v.face === face)), data])
      toast.success(`Vidéo « ${FACES.find((f) => f.id === face).name} » en ligne`)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Échec de l’envoi')
    } finally {
      setBusy((b) => { const n = { ...b }; delete n[face]; return n })
    }
  }

  const remove = async (video) => {
    if (!window.confirm(`Retirer la vidéo « ${video.face_name} » (${MODES.find((m) => m.id === video.mode).label}) du cube ?`)) return
    try {
      await deleteCubeVideo(video.id)
      setVideos((list) => list.filter((v) => v.id !== video.id))
      toast.success('Vidéo retirée')
    } catch {
      toast.error('Suppression impossible')
    }
  }

  const count = FACES.filter((f) => find(f.id)).length

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl p-6" style={{ background: 'var(--navy-surface)', border: '1px solid rgb(var(--gold-rgb) / 0.1)' }}>
        <h2 className="font-bold mb-1 flex items-center gap-2" style={{ color: 'var(--white)' }}>
          <span className="w-1 h-5 rounded-full" style={{ background: 'var(--gold)' }} />
          Vidéos du cube 3D
        </h2>
        <p className="text-sm mb-5" style={{ color: 'var(--slate)' }}>
          Chaque face du cube affiche une vidéo. Ajoutez, remplacez ou retirez ici : le changement est visible en ligne
          dans la minute qui suit. MP4 (H.264) ou WebM, {MAX_MB} Mo maximum par vidéo.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-xl p-1" style={{ background: 'rgb(var(--navy-rgb) / 0.6)', border: '1px solid rgb(var(--gold-rgb) / 0.12)' }}>
            {MODES.map((m) => (
              <button key={m.id} type="button" onClick={() => setMode(m.id)}
                className="px-4 py-2 text-sm rounded-lg transition-all"
                style={mode === m.id ? { background: 'rgb(var(--gold-rgb) / 0.15)', color: 'var(--gold)' } : { color: 'var(--slate)' }}>
                {m.label}
              </button>
            ))}
          </div>
          <span className="text-xs" style={{ color: 'var(--slate)' }}>{count} / 6 faces avec vidéo</span>
          <a href={`${CUBE_URL}?mode=${mode}`} target="_blank" rel="noreferrer"
            className="ml-auto text-sm" style={{ color: 'var(--gold)' }}>
            Voir le cube en ligne ↗
          </a>
        </div>
      </div>

      {loading ? (
        <p className="text-sm" style={{ color: 'var(--slate)' }}>Chargement…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {FACES.map((face) => (
            <FaceCard key={face.id + mode} face={face} video={find(face.id)}
              busy={face.id in busy} progress={busy[face.id] ?? 0}
              onPick={(file) => pick(face.id, file)}
              onDelete={() => remove(find(face.id))} />
          ))}
        </div>
      )}
    </div>
  )
}
