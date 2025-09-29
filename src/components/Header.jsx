import { useState } from 'react'
import { Link } from 'react-router-dom'

const Header = ({ isAuthenticated, currentUser, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
  <header className="bg-gradient-to-r from-purple-500 via-cyan-300 to-purple-500 text-gray-800 shadow-md">
      {/* Single Row Header */}
  <div className="border-b border-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            {/* Left Side - Contact Info */}
            <div className="flex items-center space-x-4 lg:space-x-6 text-xs lg:text-sm">
              {/* Phone */}
              <a href="tel:+917082647997"className="flex items-center space-x-2 hover:text-amber-400 transition-colors duration-200">
                <span className="text-xs sm:text-xl">📞</span>
                <span className="hidden sm:inline font-bold text-purple-900">7082647997</span>
              </a>
              
              {/* Email */}
              <a href="mailto:akshit.26112002@gmail.com" className="flex items-center space-x-2 hover:text-amber-400 transition-colors duration-200">
                <span className="text-xs sm:text-xl">✉️</span>
                <span className="hidden sm:inline font-bold text-purple-900">akshit.26112002@gmail.com</span>
              </a>
            </div>
            
            {/* Right Side - Logo, Admin, Login, QR */}
            <div className="flex items-center space-x-3 lg:space-x-4">
              {/* Logo */}
              <Link to="/" className="text-xs lg:text-xl font-bold text-purple-800 hover:text-red-800 transition-colors">
                Hitesh Sharma
              </Link>
              
              {/* Admin Dashboard Link - Only show when logged in */}
              {isAuthenticated && (
                <Link to="/admin" className="text-xs lg:text-sm bg-amber-300 text-blue-800 hover:bg-cyan-300 p-1 lg:px-3 py-1 rounded transition-colors font-medium border border-blue-300"
                  title="View Registered Users">
                  <span className="block lg:hidden md:hidden">Admin</span>
                  <span className="hidden md:inline lg:inline">Admin Panel</span>
                </Link>
              )}
              
              {/* Login/User Section */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-2 lg:space-x-3">
                  <span className="hidden sm:inline text-xs lg:text-sm text-cyan-200 font-bold bg-blue-700 p-1">
                    Hi, {currentUser?.fullName?.split(' ')[0]}
                  </span>
                  <button onClick={onLogout}
                    className="text-xs lg:text-sm text-cyan-300 font-bold hover:text-white hover:bg-red-800 px-2 lg:px-3 py-1 rounded transition-colors border border-blue-200 bg-red-500">
                    Logout
                  </button>
                </div>
              ) : (
                <Link to="/login"
                  className="text-xs lg:text-sm text-cyan-700 hover:text-white hover:bg-blue-100 px-2 lg:px-3 py-1 rounded transition-colors border border-blue-200">
                  Login
                </Link>
              )}
              
              {/* QR Code Button */}
              <button className="p-1 lg:p-2 hover:bg-blue-300 rounded transition-colors border border-blue-200 bg-blue-100" title="QR Code">
                <span className="text-base lg:text-lg">📱</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - Only show on larger screens */}
  <nav className="bg-gradient-to-r from-red-400 via-red-300 to-rose-400 hidden lg:block border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-center items-center h-12">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-amber-300 font-bold bg-cyan-600 rounded hover:text-cyan-300 px-3 py-2 text-sm transition-colors">Home</Link>
               <Link to="#tours" className="text-amber-300 font-bold bg-cyan-600 rounded hover:text-cyan-300 px-3 py-2 text-sm transition-colors">Tours</Link>
              <Link to="/about" className="text-amber-300 font-bold bg-cyan-600 rounded hover:text-cyan-300 px-3 py-2 text-sm transition-colors">About Us</Link>
              <Link to="/services" className="text-amber-300 font-bold bg-cyan-600 rounded hover:text-cyan-300 px-3 py-2 text-sm transition-colors">Services</Link>
              <Link to="/blog" className="text-amber-300 font-bold bg-cyan-600 rounded hover:text-cyan-300 px-3 py-2 text-sm transition-colors">Blog</Link>
              <Link to="/contact" className="text-amber-300 font-bold bg-cyan-600 rounded hover:text-cyan-300 px-3 py-2 text-sm transition-colors">Contact</Link>
              <Link to="/profile" className="text-amber-300 font-bold bg-cyan-600 rounded hover:text-cyan-300 px-3 py-2 text-sm transition-colors">Profile</Link>
              {/* Admin Link in Navigation (Desktop) */}
              {isAuthenticated && (
                <Link to="/admin"
                  className="text-blue-600 hover:text-red-400 font-bold px-3 py-2 text-sm transition-colors flex items-center border border-blue-300 rounded-lg bg-amber-200"
                  title="Admin Dashboard">
                  <span className="mr-1">👑</span>
                  Admin
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Button - Only show on small screens */}
      <div className="lg:hidden bg-zinc-800 border-t border-zinc-700">
        <button onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-full flex items-center justify-center py-3 text-zinc-300 hover:text-white transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          Menu
          <svg className={`w-4 h-4 ml-2 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-zinc-800 border-t border-zinc-700">
          <div className="px-4 py-2 space-y-1">
            <Link to="/" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/about" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>About Us</Link>
            <Link to="/services" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>Services</Link>
            <Link to="/blog" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>Blog</Link>
            <Link to="/contact" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            <Link to="/profile" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>Profile</Link>
            {/* Admin Link in Mobile Menu */}
            {isAuthenticated && (
              <Link to="/admin" className="block py-2 px-3 text-amber-400 hover:text-amber-300 hover:bg-zinc-700 rounded transition-colors font-medium border border-amber-400 mx-2"
                onClick={() => setIsMenuOpen(false)}>
                <div className="flex items-center">
                  <span className="mr-2">👑</span>
                  Admin Dashboard
                </div>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Header