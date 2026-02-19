'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    setIsAuthenticated(!!localStorage.getItem('userToken'))
  }, [mounted, pathname])

  const handleSignOut = () => {
    localStorage.removeItem('userToken')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    setIsAuthenticated(false)
    if (pathname === '/login') return
    router.push('/')
  }

  // Hide navbar on login page to avoid duplicate logo
  if (pathname === '/login') {
    return null
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent px-4 md:px-8 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="text-2xl md:text-3xl font-bold text-netflix-red">
          NETFLIX
        </Link>

        {mounted && (
          isAuthenticated ? (
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-netflix-red text-white rounded hover:bg-red-700 transition-colors text-sm md:text-base"
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 bg-netflix-red text-white rounded hover:bg-red-700 transition-colors text-sm md:text-base"
            >
              Sign In
            </Link>
          )
        )}
      </div>
    </nav>
  )
}
