import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
})

let getTokenFn = null

export function setGetToken(fn) {
  getTokenFn = fn
}

api.interceptors.request.use(async (config) => {
  if (getTokenFn) {
    try {
      const token = await getTokenFn()
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    } catch {}
  }
  return config
})

export default api