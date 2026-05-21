import { BrowserRouter as Router } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'
import Loader from './components/Loader'
import { useAppStore } from './store/appstore'
import { AppRoutes } from './routes'
import { useState } from 'react'

function App() {
  const [loading, setLoading] = useState(false)
  const token = useAppStore((state) => state.token)
  const user = useAppStore((state) => state.user)

  return (
    <Router>
      <Toaster position="top-right" reverseOrder={false} />
      {token && user && (
        <div className="bg-green-100 text-green-800 p-4 mb-4 text-center">
          Welcome, {user.name}!
        </div>
      )}
      <AppRoutes />
      <Loader visible={loading} />
    </Router>
  )
}

export default App
