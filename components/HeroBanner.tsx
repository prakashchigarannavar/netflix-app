'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { Movie } from '@/app/api/movies/route'

interface HeroBannerProps {
  featuredMovie: Movie
}

export default function HeroBanner({ featuredMovie }: HeroBannerProps) {
  return (
    <div className="relative h-[60vh] md:h-[80vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={featuredMovie.thumbnail}
          alt={featuredMovie.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-4 md:px-8 lg:px-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg">
            {featuredMovie.title}
          </h1>
          <p className="text-sm md:text-lg text-gray-300 mb-6 line-clamp-3 drop-shadow-md">
            {featuredMovie.description}
          </p>
          <div className="flex gap-4">
            <Link
              href={`/movie/${featuredMovie.id}`}
              className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded hover:bg-gray-200 transition-colors font-semibold"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play
            </Link>
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-600/70 text-white rounded hover:bg-gray-600/90 transition-colors font-semibold">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
