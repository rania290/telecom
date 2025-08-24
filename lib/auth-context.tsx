"use client"

import React, { createContext, useContext, useEffect, useState } from 'react'

interface User {
  id: string
  firstName: string
  lastName: string
  email: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: RegisterData) => Promise<boolean>
  logout: () => void
  loading: boolean
}

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Vérifier l'authentification au chargement
    const checkAuth = () => {
      const isAuth = localStorage.getItem('isAuthenticated')
      const userEmail = localStorage.getItem('userEmail')
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      
      if (isAuth === 'true' && userEmail) {
        const foundUser = users.find((u: User) => u.email === userEmail)
        if (foundUser) {
          setUser(foundUser)
        } else {
          // Utilisateur non trouvé, déconnecter
          logout()
        }
      }
      setLoading(false)
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find((u: User & { password: string }) => 
        u.email === email && u.password === password
      )

      if (user) {
        const { password: _, ...userWithoutPassword } = user
        setUser(userWithoutPassword)
        localStorage.setItem('isAuthenticated', 'true')
        localStorage.setItem('userEmail', email)
        return true
      }
      return false
    } catch (error) {
      console.error('Erreur de connexion:', error)
      return false
    }
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      
      // Vérifier si l'email existe déjà
      const existingUser = users.find((u: User) => u.email === userData.email)
      if (existingUser) {
        return false
      }

      // Créer le nouvel utilisateur
      const newUser = {
        id: Date.now().toString(),
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password
      }

      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))
      return true
    } catch (error) {
      console.error('Erreur d\'inscription:', error)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userEmail')
  }

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
} 