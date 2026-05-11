import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Truck, ChevronDown } from 'lucide-react'
import { categories } from '../data/products'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const location = useLocation()

  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setDropdownOpen(false)
  }, [location])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/catalog', label: 'Products' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
  ]

  // Determine navbar background and text colors
  const getNavClasses = () => {
    // On home page: transparent when not scrolled, white bg when scrolled
    if (isHomePage) {
      return scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-lg'
        : 'bg-transparent'
    }
    // On other pages: always white bg (since pages have light backgrounds)
    return 'bg-white/95 backdrop-blur-md shadow-sm'
  }

  const getTextColor = () => {
    // On home page: white text when not scrolled, dark when scrolled
    if (isHomePage) {
      return scrolled ? 'text-dark-900' : 'text-white'
    }
    // On other pages: always dark text
    return 'text-dark-900'
  }

  const getSubTextColor = () => {
    if (isHomePage) {
      return scrolled ? 'text-dark-600' : 'text-white/80'
    }
    return 'text-dark-600'
  }

  const getLinkColor = (isActive) => {
    if (isActive) {
      return 'text-brand-600 bg-brand-50'
    }
    // On home page
    if (isHomePage) {
      return scrolled
        ? 'text-dark-700 hover:text-brand-600 hover:bg-gray-50'
        : 'text-white/90 hover:text-white hover:bg-white/10'
    }
    // On other pages
    return 'text-dark-700 hover:text-brand-600 hover:bg-gray-50'
  }

  const getMobileBtnColor = () => {
    if (isHomePage) {
      return scrolled ? 'text-dark-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'
    }
    return 'text-dark-900 hover:bg-gray-100'
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${getNavClasses()}`}>
      {/* Top bar */}
      <div className={`text-white text-sm py-1.5 hidden md:block transition-colors duration-300 ${
        isHomePage && !scrolled ? 'bg-black/20' : 'bg-brand-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone size={14} /> +91 98765 43210
            </span>
            <span className="flex items-center gap-1.5">
              <Truck size={14} /> Free Site Inspection
            </span>
          </div>
          <span>ISO 9001:2015 Certified Company</span>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-brand-500/30 transition-shadow">
              <Truck className="text-white" size={24} />
            </div>
            <div className="hidden sm:block">
              <h1 className={`font-bold text-lg md:text-xl leading-tight transition-colors duration-300 ${getTextColor()}`}>
                Gourav Lifters
              </h1>
              <p className={`text-xs transition-colors duration-300 ${getSubTextColor()}`}>
                & Crane Services
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              link.label === 'Products' ? (
                <div key={link.path} className="relative" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
                  <Link
                    to={link.path}
                    className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      getLinkColor(location.pathname.startsWith('/catalog'))
                    }`}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </Link>

                  {/* Dropdown */}
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/catalog/${cat.id}`}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50 transition-colors text-sm text-dark-700"
                        >
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                            <span className="text-white text-xs font-bold">{cat.name[0]}</span>
                          </div>
                          <span className="font-medium">{cat.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    getLinkColor(location.pathname === link.path)
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}

            <Link
              to="/contact"
              className="ml-3 px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-semibold rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-105 transition-all"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${getMobileBtnColor()}`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  location.pathname === link.path || (link.path === '/catalog' && location.pathname.startsWith('/catalog'))
                    ? 'text-brand-600 bg-brand-50'
                    : 'text-dark-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile category links */}
            <div className="pt-2 pb-1">
              <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Categories</p>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/catalog/${cat.id}`}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-dark-600 hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                    <span className="text-white text-xs font-bold">{cat.name[0]}</span>
                  </div>
                  {cat.name}
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="block w-full text-center px-5 py-3 bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-semibold rounded-xl"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar