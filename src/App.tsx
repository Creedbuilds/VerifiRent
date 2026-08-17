import { AuthProvider } from './app/AuthProvider'
import { AppRoutes } from './app/AppRoutes'

export function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
