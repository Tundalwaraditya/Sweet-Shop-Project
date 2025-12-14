import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'))

  // keep axios header in sync
  useEffect(() => {
    if (token) {
      api.setToken(token)
    } else {
      api.clearToken()
    }
  }, [token])

  function login(jwt) {
    localStorage.setItem('token', jwt)
    setToken(jwt)
    api.setToken(jwt)
  }

  function logout() {
    localStorage.removeItem('token')
    setToken(null)
    api.clearToken()
  }

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
