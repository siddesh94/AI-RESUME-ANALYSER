import { useState } from 'react'
import './App.css'
import Register from './pages/Register'
import { Toaster } from 'react-hot-toast'
import Loader from './components/Loader'
import Login from './pages/Login'

function App() {
  const [loading, setLoading] = useState(false)

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      {/* <Register loading={loading} setLoading={setLoading} /> */}
      <Login loading={loading} setLoading={setLoading} />
      <Loader visible={loading} />
    </>
  )
}

export default App
