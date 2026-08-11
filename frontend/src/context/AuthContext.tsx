import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export type UserProfile = {
  id: string
  name: string
  email: string
  state: string
  collegeId: string
  collegeName: string
  campusId: string
  campusName: string
  course: string
  department: string
  year: string
  semester: string
}

type BackendAuthResponse = {
  id: number
  name: string
  email: string
}

type AuthContextType = {
  user: UserProfile | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (name: string, email: string, password: string) => Promise<boolean>
  completeOnboarding: (
    profile: Omit<UserProfile, 'id' | 'name' | 'email'>,
  ) => void
  logout: () => void
}

const AUTH_KEY = 'campusone_user'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem(AUTH_KEY)
    return stored ? JSON.parse(stored) : null
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(AUTH_KEY)
    }
  }, [user])

  async function signup(
    name: string,
    email: string,
    password: string,
  ): Promise<boolean> {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      })

      if (!response.ok) {
        return false
      }

      const data: BackendAuthResponse = await response.json()

      const newUser: UserProfile = {
        id: String(data.id),
        name: data.name,
        email: data.email,
        state: '',
        collegeId: '',
        collegeName: '',
        campusId: '',
        campusName: '',
        course: '',
        department: '',
        year: '',
        semester: '',
      }

      setUser(newUser)
      return true
    } catch {
      return false
    }
  }

  async function login(
    email: string,
    password: string,
  ): Promise<boolean> {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      })

      if (!response.ok) {
        return false
      }

      const data: BackendAuthResponse = await response.json()

      const loggedInUser: UserProfile = {
        id: String(data.id),
        name: data.name,
        email: data.email,
        state: '',
        collegeId: '',
        collegeName: '',
        campusId: '',
        campusName: '',
        course: '',
        department: '',
        year: '',
        semester: '',
      }

      setUser(loggedInUser)
      return true
    } catch {
      return false
    }
  }

  function completeOnboarding(
    profile: Omit<UserProfile, 'id' | 'name' | 'email'>,
  ) {
    if (!user) return

    setUser({
      ...user,
      ...profile,
    })
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        completeOnboarding,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
