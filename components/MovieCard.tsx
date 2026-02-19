'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { Movie } from '@/app/api/movies/route'

interface MovieCardProps {
  movie: Movie
}

export default function MovieCard({ movie }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/movie/${movie.id}`}>
      <div
        className="relative group cursor-pointer transition-transform duration-300 ease-out"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          transform: isHovered ? 'scale(1.1)' : 'scale(1)',
          zIndex: isHovered ? 10 : 1,
        }}
      >
        {/* Movie Thumbnail */}
        <div className="relative w-full h-48 md:h-64 rounded-lg overflow-hidden bg-gray-800">
          <Image
            src={movie.thumbnail}
            alt={movie.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 200px, 300px"
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Play Button - appears on hover */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 rounded-full p-3 md:p-4 transform scale-0 group-hover:scale-100 transition-transform duration-300">
              <svg
                className="w-6 h-6 md:w-8 md:h-8 text-netflix-red"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        {/* Movie Title - appears on hover */}
        {isHovered && (
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
            <h3 className="text-white text-sm md:text-base font-semibold truncate">
              {movie.title}
            </h3>
          </div>
        )}
      </div>
    </Link>
  )
}
