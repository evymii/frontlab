import Link from 'next/link'
import { getPopularMovies, getImageUrl } from '@/services/moviesApi'

export const metadata = {
  title: 'Movies — Studio Ghibli',
  description: 'Free Studio Ghibli movie data fetched from the public Ghibli API.',
}

export default async function MoviesPage() {
  let movies
  try {
    movies = await getPopularMovies()
  } catch (error) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-8">
        <div className="rounded-3xl border border-red-300 bg-red-50 p-8 text-red-900">
          <h1 className="text-2xl font-bold">Failed to load movie data</h1>
          <p className="mt-3 text-sm text-red-800">
            {error instanceof Error ? error.message : 'Unknown error while fetching movie data.'}
          </p>
        </div>
      </div>
    )
  }

  const films = movies || []

  return (
    <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-gray-500">/movies</p>
        <h1 className="text-3xl font-bold text-gray-900">Popular Movies</h1>
        <p className="max-w-2xl text-sm text-gray-600">
          Data is fetched from the free Studio Ghibli API `/films` endpoint.
          This page is rendered on the server and the list is included in the HTML.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {films.map((movie) => (
          <Link
            key={movie.id}
            href={`/movies/${movie.id}`}
            className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
          >
            {movie.movie_banner || movie.image ? (
              <img
                src={getImageUrl(movie.movie_banner || movie.image)}
                alt={movie.title}
                className="h-72 w-full object-cover"
              />
            ) : (
              <div className="flex h-72 items-center justify-center bg-gray-100 text-gray-500">
                No image
              </div>
            )}
            <div className="p-5">
              <p className="text-xs text-gray-500">#{movie.id}</p>
              <h2 className="mt-2 text-lg font-semibold text-gray-900">{movie.title}</h2>
              <p className="mt-3 text-sm text-gray-600 line-clamp-3">{movie.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
