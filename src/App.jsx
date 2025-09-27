import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import AdminDashboard from './components/AdminDashboard'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Welcome from './pages/Welcome'

// Admin Access Component
const AdminAccess = ({ isAuthenticated, children }) => {
  const location = useLocation()
  
  // Check if URL has #admin hash or is /admin route
  const isAdminAccess = location.hash === '#admin' || location.pathname === '/admin'
  
  if (isAuthenticated && isAdminAccess) {
    return children
  }
  
  return <Navigate to="/" replace />
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = () => {
      const users = JSON.parse(localStorage.getItem('users')) || []
      const currentUserEmail = localStorage.getItem('currentUser')
      
      if (currentUserEmail) {
        const user = users.find(u => u.email === currentUserEmail)
        if (user) {
          setIsAuthenticated(true)
          setCurrentUser(user)
        }
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  const handleLogin = (user) => {
    setIsAuthenticated(true)
    setCurrentUser(user)
    localStorage.setItem('currentUser', user.email)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentUser(null)
    localStorage.removeItem('currentUser')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col">
        {isAuthenticated && <Header 
          isAuthenticated={isAuthenticated} 
          currentUser={currentUser} 
          onLogout={handleLogout} 
        />}
        
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                isAuthenticated ? 
                <Home /> : 
                <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/login" 
              element={
                isAuthenticated ? 
                <Navigate to="/" replace /> : 
                <Login onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/register" 
              element={
                isAuthenticated ? 
                <Navigate to="/" replace /> : 
                <Register onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/welcome" 
              element={
                isAuthenticated ? 
                <Welcome currentUser={currentUser} /> : 
                <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/admin" 
              element={
                <AdminAccess isAuthenticated={isAuthenticated}>
                  <AdminDashboard />
                </AdminAccess>
              } 
            />
            {/* Catch all route for admin access via hash */}
            <Route 
              path="*" 
              element={
                <AdminAccess isAuthenticated={isAuthenticated}>
                  <AdminDashboard />
                </AdminAccess>
              } 
            />
          </Routes>
        </main>

        {isAuthenticated && <Footer />}
      </div>
    </Router>
  )
}

export default App