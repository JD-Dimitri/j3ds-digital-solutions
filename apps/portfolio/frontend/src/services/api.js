import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Auto logout on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const login = (email, password) =>
  api.post('/api/login_check', { username: email, password })

export const register = (data) =>
  api.post('/api/register', data)

export const getMe = () =>
  api.get('/api/me')

// Projects
export const getProjects = () =>
  api.get('/api/projects')

export const createProject = (data) =>
  api.post('/api/projects', data)

export const deleteProject = (id) =>
  api.delete(`/api/projects/${id}`)

// Services
export const getServices = () =>
  api.get('/api/services')

export const createService = (data) =>
  api.post('/api/services', data)

export const deleteService = (id) =>
  api.delete(`/api/services/${id}`)

// Upload
export const uploadFile = (file) => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/api/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

// Vidéos du cube 3D (lecture publique, gestion admin)
export const getCubeVideos = (mode) =>
  api.get('/api/cube-videos', { params: mode ? { mode } : {} })

export const uploadCubeVideo = (mode, face, file, onProgress) => {
  const form = new FormData()
  form.append('mode', mode)
  form.append('face', String(face))
  form.append('file', file)
  return api.post('/api/admin/cube-videos', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 0, // grosses vidéos : pas de délai d'expiration côté navigateur
    onUploadProgress: (e) => e.total && onProgress?.(Math.round((e.loaded / e.total) * 100)),
  })
}

export const deleteCubeVideo = (id) =>
  api.delete(`/api/admin/cube-videos/${id}`)

// Accès aux espaces Expérience 3D / J3DS Agency AI (lecture publique, écriture admin)
export const getSettings = () =>
  api.get('/api/settings')

export const updateSetting = (key, enabled) =>
  api.put(`/api/admin/settings/${key}`, { enabled })

export const getUploadUrl = (path) =>
  path ? `${BASE_URL}${path}` : null

export default api
