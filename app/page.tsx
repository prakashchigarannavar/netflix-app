import Navbar from '@/components/Navbar'
import HeroBanner from '@/components/HeroBanner'
import MovieRow from '@/components/MovieRow'
import { groupMoviesByCategory } from '@/lib/movies'
import type { Movie } from '@/app/api/movies/route'

// Fetch movies for server component
async function getMovies(): Promise<Movie[]> {
  // In server components, we need to use absolute URL
  // For production, set NEXT_PUBLIC_BASE_URL environment variable
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  
  const response = await fetch(`${baseUrl}/api/movies`, {
    cache: 'no-store',
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch movies')
  }
  
  return response.json()
}

export default async function HomePage() {
  // Fetch movies from API
  const movies = await getMovies()
  
  // Get featured movie (first trending movie)
  const featuredMovie = movies.find(movie => movie.category === 'Trending') || movies[0]
  
  // Group movies by category
  const moviesByCategory = groupMoviesByCategory(movies)
  
  // Define category order for display
  const categoryOrder = ['Trending', 'Action', 'Drama']

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Banner */}
      <div className="pt-16">
        <HeroBanner featuredMovie={featuredMovie} />
      </div>

      {/* Movie Rows */}
      <div className="mt-8 pb-16">
        {categoryOrder.map((category) => {
          const categoryMovies = moviesByCategory[category]
          if (!categoryMovies || categoryMovies.length === 0) return null
          
          return (
            <MovieRow
              key={category}
              title={category}
              movies={categoryMovies}
            />
          )
        })}
      </div>
    </main>
  )
}
