import { NextResponse } from 'next/server'

export interface Movie {
  id: string
  title: string
  description: string
  genre: string
  thumbnail: string
  videoUrl: string
  category: string
}

// Mock movie data
const mockMovies: Movie[] = [
  {
    id: '1',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    genre: 'Action, Crime, Drama',
    thumbnail: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video1',
    category: 'Trending',
  },
  {
    id: '2',
    title: 'Inception',
    description: 'A skilled thief is given a chance at redemption if he can pull off the impossible task of inception: planting an idea in someone\'s mind.',
    genre: 'Action, Sci-Fi, Thriller',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video2',
    category: 'Trending',
  },
  {
    id: '3',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    genre: 'Adventure, Drama, Sci-Fi',
    thumbnail: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video3',
    category: 'Action',
  },
  {
    id: '4',
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    genre: 'Drama',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video4',
    category: 'Drama',
  },
  {
    id: '5',
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    genre: 'Crime, Drama',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video5',
    category: 'Action',
  },
  {
    id: '6',
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    genre: 'Crime, Drama',
    thumbnail: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video6',
    category: 'Drama',
  },
  {
    id: '7',
    title: 'Fight Club',
    description: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much bigger.',
    genre: 'Drama',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video7',
    category: 'Action',
  },
  {
    id: '8',
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    genre: 'Action, Sci-Fi',
    thumbnail: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video8',
    category: 'Action',
  },
  {
    id: '9',
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
    genre: 'Drama, Romance',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video9',
    category: 'Drama',
  },
  {
    id: '10',
    title: 'The Lord of the Rings',
    description: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
    genre: 'Adventure, Drama, Fantasy',
    thumbnail: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=800&h=1200&fit=crop',
    videoUrl: 'https://example.com/video10',
    category: 'Trending',
  },
]

export async function GET() {
  const apiKey = process.env.TMDB_API_KEY
  
  // If API key is available, try to fetch from TMDB
  if (apiKey) {
    try {
      // Fetch trending movies from TMDB
      const trendingResponse = await fetch(
        `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}&language=en-US`
      )
      
      if (trendingResponse.ok) {
        const trendingData = await trendingResponse.json()
        
        // Fetch popular movies for other categories
        const popularResponse = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`
        )
        
        const popularData = popularResponse.ok ? await popularResponse.json() : { results: [] }
        
        // Transform TMDB data to our Movie format
        const transformMovie = (tmdbMovie: any, category: string): Movie => {
          const genres = tmdbMovie.genre_ids?.map((id: number) => {
            const genreMap: Record<number, string> = {
              28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
              80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
              14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
              9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
              53: 'Thriller', 10752: 'War', 37: 'Western'
            }
            return genreMap[id] || 'Unknown'
          }).join(', ') || 'Unknown'
          
          return {
            id: tmdbMovie.id.toString(),
            title: tmdbMovie.title,
            description: tmdbMovie.overview || 'No description available.',
            genre: genres,
            thumbnail: tmdbMovie.poster_path 
              ? `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}`
              : 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=800&h=1200&fit=crop',
            videoUrl: `https://example.com/video${tmdbMovie.id}`,
            category: category,
          }
        }
        
        // Combine trending and popular movies
        const movies: Movie[] = [
          ...trendingData.results.slice(0, 5).map((m: any) => transformMovie(m, 'Trending')),
          ...popularData.results.slice(0, 3).map((m: any) => transformMovie(m, 'Action')),
          ...popularData.results.slice(3, 6).map((m: any) => transformMovie(m, 'Drama')),
        ]
        
        return NextResponse.json(movies)
      }
    } catch (error) {
      console.error('Error fetching from TMDB:', error)
      // Fall through to mock data
    }
  }
  
  // Fallback to mock data if API key is not available or request fails
  await new Promise(resolve => setTimeout(resolve, 100))
  return NextResponse.json(mockMovies)
}
