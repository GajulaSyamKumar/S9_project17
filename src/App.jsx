import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Error from './components/Error'

function App() {
  const [page, setPage] = useState('login')
  const [loggedInUser, setLoggedInUser] = useState(null)

  const handleLoginSuccess = (userData) => {
    setLoggedInUser(userData)
    setPage('dashboard')
  }

  const handleLoginError = () => {
    setPage('error')
  }

  return (
    <>
      {page === 'login' && <Login onSuccess={handleLoginSuccess} onError={handleLoginError} />}
      {page === 'dashboard' && <Dashboard user={loggedInUser} />}
      {page === 'error' && <Error />}
    </>
  )
}

export default App
