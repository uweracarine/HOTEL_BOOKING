import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Stays', to: '/search' },
    { label: 'Popular', to: '/search?destination=Kigali' },
  ]

  return (
    <header className='sticky top-0 z-50 bg-primary shadow-md'>
      <div className='max-w-6xl mx-auto px-4 h-16 flex items-center justify-between'>

        {/* Logo */}
        <Link to='/' className='flex items-center gap-1 text-white font-extrabold text-2xl tracking-tight'>
          <span className='text-accent'>Stay</span>Finder
        </Link>

        {/* Desktop Nav */}
        <nav className='hidden md:flex items-center gap-1'>
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.to}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors
                ${pathname === link.to
                  ? 'bg-white text-primary'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to='/login'
            className={`px-4 py-1.5 rounded border text-sm font-medium transition-colors ml-2
              ${pathname === '/login'
                ? 'bg-white text-primary border-white'
                : 'border-white text-white hover:bg-white hover:text-primary'}`}
          >
            Sign in
          </Link>
          <Link
            to='/signup'
            className='px-4 py-1.5 rounded border border-accent bg-accent text-primary text-sm font-bold hover:bg-yellow-400 transition-colors'
          >
            Register
          </Link>
          <span className='text-white text-xs ml-2 opacity-70'>🌐 English</span>
        </nav>

        {/* Mobile hamburger */}
        <button
          className='md:hidden text-white focus:outline-none'
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label='Toggle menu'
        >
          <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            {menuOpen
              ? <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
              : <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className='md:hidden bg-primary border-t border-blue-800 px-4 pb-4 flex flex-col gap-2'>
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className='text-white py-2 border-b border-blue-800'
            >
              {link.label}
            </Link>
          ))}
          <Link to='/login' onClick={() => setMenuOpen(false)} className='text-white py-2 border-b border-blue-800'>Sign in</Link>
          <Link to='/signup' onClick={() => setMenuOpen(false)} className='text-accent py-2 font-bold'>Register</Link>
        </div>
      )}
    </header>
  )
}
