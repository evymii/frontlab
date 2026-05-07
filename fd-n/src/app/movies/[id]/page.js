import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getMovie, getImageUrl } from '@/services/moviesApi'

export async function generateMetadata({ params }) {
  const movie = await getMovie(params.id)
  if (!movie) {
    return {
      title: 'Movie not found',
      description: 'The requested movie could not be found.',
    }
  }

  return {
    title: `${movie.title} — Studio Ghibli`,
    description: movie.description?.slice(0, 150),
    openGraph: {
      title: `${movie.title} — Studio Ghibli`,
      description: movie.description?.slice(0, 150),
    },
  }
}

export default async function MovieDetailPage({ params }) {
  const movie = await getMovie(params.id)
  if (!movie) {
    notFound()
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-8 flex flex-col gap-8">
      <div>
        <p className="text-sm text-gray-500">/movies/{params.id}</p>
        <h1 className="text-3xl font-bold text-gray-900">{movie.title}</h1>
        <p className="mt-2 text-sm text-gray-600">Release date: {movie.release_date}</p>
        <p className="mt-1 text-sm text-gray-600">Director: {movie.director}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        {movie.movie_banner || movie.image ? (
          <img
            src={getImageUrl(movie.movie_banner || movie.image)}
            alt={movie.title}
            className="h-full w-full rounded-3xl object-cover"
          />
        ) : (
          <div className="flex h-full min-h-80 items-center justify-center rounded-3xl bg-gray-100 text-gray-500">
            No poster
          </div>
        )}

        <div className="flex flex-col gap-6">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500 mb-3">Overview</p>
            <p className="text-base leading-7 text-gray-700">{movie.overview}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p className="font-semibold text-gray-900">Rating</p>
              <p>{movie.vote_average}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Votes</p>
              <p>{movie.vote_count}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/movies"
          className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:border-gray-900 hover:text-gray-900 transition"
        >
          ← Back to movies
        </Link>
      </div>
    </div>
  )
}
