import type { Movie } from '@/app/api/movies/route'

/**
 * Fetches all movies from the API
 * Works in server components (uses relative URL)
 */
export async function getMovies(): Promise<Movie[]> {
  // In server components, use relative URL
  // In client components, use absolute URL
  const baseUrl = typeof window !== 'undefined' 
    ? window.location.origin 
    : process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  
  const response = await fetch(`${baseUrl}/api/movies`, {
    cache: 'no-store', // Always fetch fresh data
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch movies')
  }
  
  return response.json()
}

/**
 * Client-side function to fetch movies
 */
export async function getMoviesClient(): Promise<Movie[]> {
  const response = await fetch('/api/movies', {
    cache: 'no-store',
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch movies')
  }
  
  return response.json()
}

/**
 * Fetches a single movie by ID
 */
export async function getMovieById(id: string): Promise<Movie | null> {
  const movies = await getMovies()
  return movies.find(movie => movie.id === id) || null
}

/**
 * Groups movies by category
 */
export function groupMoviesByCategory(movies: Movie[]): Record<string, Movie[]> {
  return movies.reduce((acc, movie) => {
    if (!acc[movie.category]) {
      acc[movie.category] = []
    }
    acc[movie.category].push(movie)
    return acc
  }, {} as Record<string, Movie[]>)
}
