/**
 * Stub authentication hook.
 * Replace with real auth provider (e.g., Auth0, Firebase, custom API).
 */

import { useCallback, useState } from 'react'

interface UseAuthReturn {
  isAuthenticated: boolean
  login: () => Promise<void>
  logout: () => void
}

export function useAuth(): UseAuthReturn {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = useCallback(async () => {
    // TODO: wire up actual authentication flow
    setIsAuthenticated(true)
  }, [])

  const logout = useCallback(() => {
    setIsAuthenticated(false)
  }, [])

  return { isAuthenticated, login, logout }
}
