import { useState } from 'react'
import { Link } from 'react-router-dom'

const Header = ({ isAuthenticated, currentUser, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-zinc-900 text-white">
      {/* Single Row Header */}
      <div className="border-b border-zinc-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            {/* Left Side - Contact Info */}
            <div className="flex items-center space-x-4 lg:space-x-6 text-xs lg:text-sm">
              {/* Phone */}
              <a
                href="tel:+6588991102"
                className="flex items-center space-x-2 hover:text-amber-400 transition-colors duration-200"
              >
                <span className="text-amber-400">📞</span>
                <span className="hidden sm:inline text-zinc-300">7082647997</span>
              </a>
              
              {/* Email */}
              <a
                href="mailto:hello@hoofinexperiocom"
                className="flex items-center space-x-2 hover:text-amber-400 transition-colors duration-200"
              >
                <span className="text-amber-400">✉️</span>
                <span className="hidden sm:inline text-zinc-300">akshit.26112002@gmail.com</span>
              </a>
            </div>
            
            {/* Right Side - Logo, Admin, Login, QR */}
            <div className="flex items-center space-x-3 lg:space-x-4">
              {/* Logo */}
              <Link to="/" className="text-xl lg:text-xl font-bold text-white hover:text-amber-400 transition-colors">
                Hitesh Sharma
              </Link>
              
              {/* Admin Dashboard Link - Only show when logged in */}
              {isAuthenticated && (
                <Link
                  to="/admin"
                  className="text-xs lg:text-sm bg-amber-600 text-white hover:bg-amber-700 px-2 lg:px-3 py-1 rounded transition-colors font-medium"
                  title="View Registered Users"
                >
                  Admin
                </Link>
              )}
              
              {/* Login/User Section */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-2 lg:space-x-3">
                  <span className="hidden sm:inline text-xs lg:text-sm text-zinc-300">
                    Hi, {currentUser?.fullName?.split(' ')[0]}
                  </span>
                  <button
                    onClick={onLogout}
                    className="text-xs lg:text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 px-2 lg:px-3 py-1 rounded transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="text-xs lg:text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 px-2 lg:px-3 py-1 rounded transition-colors"
                >
                  Login
                </Link>
              )}
              
              {/* QR Code Button */}
              <button className="p-1 lg:p-2 hover:bg-zinc-800 rounded transition-colors" title="QR Code">
                <span className="text-base lg:text-lg">📱</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation - Only show on larger screens */}
      <nav className="bg-zinc-900 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-center items-center h-12">
            <div className="flex items-center space-x-8">
              <a href="/" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Home
              </a>
              <a href="#about" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                About Us
              </a>
              <div className="relative group">
                <a href="#tours" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors flex items-center">
                  Tours
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </div>
              <a href="#private" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Private/Custom Tours
              </a>
              <a href="#booking" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                Booking
              </a>
             
              <div className="relative group">
                <a href="#spotlight" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors flex items-center">
                  Spotlight
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </div>
              <div className="relative group">
                <a href="#collaborate" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors flex items-center">
                  Let's Collaborate
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </div>
              <a href="#faq" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                FAQ
              </a>

              {/* Admin Link in Navigation (Desktop) */}
              {isAuthenticated && (
                <Link
                  to="/admin"
                  className="text-amber-400 hover:text-amber-300 px-3 py-2 text-sm font-medium transition-colors flex items-center border border-amber-400 rounded-lg"
                  title="Admin Dashboard"
                >
                  <span className="mr-2">👑</span>
                  Admin
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Button - Only show on small screens */}
      <div className="lg:hidden bg-zinc-800 border-t border-zinc-700">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-full flex items-center justify-center py-3 text-zinc-300 hover:text-white transition-colors"
        >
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
            <a href="/" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              Home
            </a>
            <a href="#about" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              About Us
            </a>
            <a href="#tours" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              Tours
            </a>
            <a href="#private" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              Private/Custom Tours
            </a>
            <a href="#booking" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              Booking
            </a>
            <a href="#membership" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              About Membership
            </a>
            <a href="#spotlight" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              Spotlight
            </a>
            <a href="#collaborate" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              Let's Collaborate
            </a>
            <a href="#faq" className="block py-2 px-3 text-zinc-300 hover:text-white hover:bg-zinc-700 rounded transition-colors">
              FAQ
            </a>

            {/* Admin Link in Mobile Menu */}
            {isAuthenticated && (
              <Link
                to="/admin"
                className="block py-2 px-3 text-amber-400 hover:text-amber-300 hover:bg-zinc-700 rounded transition-colors font-medium border border-amber-400 mx-2"
                onClick={() => setIsMenuOpen(false)}
              >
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