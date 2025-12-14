import axios from 'axios'

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// set JWT token
function setToken(token) {
  if (token) {
    instance.defaults.headers.common['Authorization'] = `Bearer ${token}`
  } else {
    delete instance.defaults.headers.common['Authorization']
  }
}

// clear JWT token
function clearToken() {
  delete instance.defaults.headers.common['Authorization']
  localStorage.removeItem('token')
}

// global response interceptor
instance.interceptors.response.use(
  response => response,
  error => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      clearToken()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default {
  get: (url, opts) => instance.get(url, opts),
  post: (url, data, opts) => instance.post(url, data, opts),
  put: (url, data, opts) => instance.put(url, data, opts),
  del: (url, opts) => instance.delete(url, opts),
  setToken,
  clearToken
}
