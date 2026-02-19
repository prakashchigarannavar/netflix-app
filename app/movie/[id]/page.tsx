'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import type { Movie } from '@/app/api/movies/route'

export default function MovieDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Simulate authentication check (checking localStorage)
    // In a real app, this would check for a token or session
    const token = localStorage.getItem('userToken')
    setIsAuthenticated(!!token)

    // Fetch movie data
    const fetchMovie = async () => {
      try {
        const response = await fetch('/api/movies')
        const movies: Movie[] = await response.json()
        const foundMovie = movies.find(m => m.id === params.id)
        setMovie(foundMovie || null)
      } catch (error) {
        console.error('Error fetching movie:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMovie()
  }, [params.id])

  const handlePlayClick = () => {
    if (!isAuthenticated) {
      router.push(`/login?redirect=${encodeURIComponent(`/movie/${params.id}`)}`)
      return
    }
    // In a real app, this would play the video
    alert(`Playing: ${movie?.title}`)
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-xl">Loading...</div>
        </div>
      </>
    )
  }

  if (!movie) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Movie not found</h1>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-netflix-red text-white rounded hover:bg-red-700 transition-colors"
            >
              Go Home
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="pt-20">
        {/* Hero Section */}
        <div className="relative h-[50vh] md:h-[70vh] w-full">
          <Image
            src={movie.thumbnail}
            alt={movie.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-black/60 to-transparent" />
        </div>

        {/* Movie Details */}
        <div className="px-4 md:px-8 lg:px-16 py-8 md:py-12">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              {movie.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-gray-700 rounded text-sm">
                {movie.genre}
              </span>
              <span className="px-3 py-1 bg-gray-700 rounded text-sm">
                {movie.category}
              </span>
            </div>

            <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
              {movie.description}
            </p>

            {/* Play Button */}
            <button
              onClick={handlePlayClick}
              className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded hover:bg-gray-200 transition-colors font-semibold text-lg"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              {isAuthenticated ? 'Play' : 'Sign In to Play'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
