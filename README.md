# Netflix Clone - Streaming Frontend

A modern Netflix-style streaming frontend application built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Features

- 🎬 **Homepage** with hero banner and categorized movie rows
- 🎥 **Movie Details Page** with full movie information
- 🎨 **Netflix-style Dark UI** with smooth animations
- 📱 **Fully Responsive** design for all devices
- ⚡ **Fast Performance** with Next.js 14 App Router
- 🎯 **Type-Safe** with TypeScript

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Image Optimization**: Next.js Image component

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── movies/
│   │       └── route.ts          # Mock API endpoint
│   ├── movie/
│   │   └── [id]/
│   │       └── page.tsx          # Movie details page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── components/
│   ├── HeroBanner.tsx           # Hero banner component
│   ├── MovieCard.tsx             # Movie card component
│   ├── MovieRow.tsx              # Movie row component
│   └── Navbar.tsx                # Navigation bar
├── lib/
│   └── movies.ts                 # Movie data utilities
└── public/                       # Static assets
```

## Features Overview

### Homepage (`/`)
- Netflix-style dark UI
- Responsive navbar with logo and login button
- Hero banner showing featured movie
- Multiple movie rows by category (Trending, Action, Drama)
- Horizontal scroll with smooth animations
- Hover effects on movie cards

### Movie Details Page (`/movie/[id]`)
- Large movie thumbnail
- Movie title, description, and genre
- Play button with authentication check
- Responsive layout

### Components

- **Navbar**: Fixed navigation bar with logo and login button
- **HeroBanner**: Large hero section with featured movie
- **MovieCard**: Reusable movie card with hover animations
- **MovieRow**: Horizontal scrolling movie row by category

## API

The application includes a mock API endpoint at `/api/movies` that returns sample movie data. The API returns an array of movie objects with the following structure:

```typescript
{
  id: string
  title: string
  description: string
  genre: string
  thumbnail: string
  videoUrl: string
  category: string
}
```

## Authentication

Authentication is simulated using localStorage. The app checks for a `userToken` in localStorage to determine if a user is authenticated. The login page is not implemented yet, but the structure is prepared for future implementation.

## Styling

The application uses Tailwind CSS with custom Netflix-inspired colors:
- `netflix-red`: #E50914
- `netflix-black`: #141414
- `netflix-dark`: #181818

## Development

- Run `npm run dev` to start the development server
- Run `npm run build` to create a production build
- Run `npm start` to start the production server
- Run `npm run lint` to run ESLint

## Future Enhancements

- User authentication and login page
- Video playback functionality
- User profiles and watchlists
- Search functionality
- Movie recommendations

## License

This project is for educational purposes.
