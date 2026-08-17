type DemoUser = {
  id: string
  email: string | null
}

type DemoSession = {
  user: DemoUser | null
}

const STORAGE_KEY = 'verifirent-demo-user'

const readStoredUser = (): DemoUser | null => {
  if (typeof window === 'undefined') {
    return null
  }

  const rawUser = window.localStorage.getItem(STORAGE_KEY)
  if (!rawUser) {
    return null
  }

  try {
    return JSON.parse(rawUser) as DemoUser
  } catch {
    window.localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

const writeStoredUser = (user: DemoUser | null) => {
  if (typeof window === 'undefined') {
    return
  }

  if (!user) {
    window.localStorage.removeItem(STORAGE_KEY)
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export const authService = {
  getSession: async () => ({
    data: { session: readStoredUser() ? { user: readStoredUser() } : null },
    error: null,
  }),

  onAuthStateChange: (_callback: (event: string, session: DemoSession | null) => void) => ({
    data: {
      unsubscribe: () => undefined,
    },
  }),

  signInWithEmail: async (email: string, password: string) => {
    const normalizedEmail = email.trim()
    if (!normalizedEmail || !password.trim()) {
      return {
        data: { user: null },
        error: { message: 'Please enter both email and password.' },
      }
    }

    const user = { id: `demo-user-${Date.now()}`, email: normalizedEmail }
    writeStoredUser(user)

    return {
      data: { user },
      error: null,
    }
  },

  signUpWithEmail: async (email: string, password: string) => {
    const normalizedEmail = email.trim()
    if (!normalizedEmail || !password.trim()) {
      return {
        data: { user: null },
        error: { message: 'Please enter your email and password.' },
      }
    }

    const user = { id: `demo-user-${Date.now()}`, email: normalizedEmail }
    writeStoredUser(user)

    return {
      data: { user },
      error: null,
    }
  },

  signOut: async () => {
    writeStoredUser(null)
    return { error: null }
  },
}
