const BASE_URL = 'https://ghibliapi.vercel.app/api'

async function fetchJson(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    if (res.status === 404) return null
    throw new Error(`Failed to fetch ${path}: ${res.status}`)
  }

  return res.json()
}

export function getImageUrl(path) {
  if (!path) return null
  return path
}

export async function getPopularMovies() {
  return fetchJson('/films')
}

export async function getMovie(id) {
  if (!id) return null
  return fetchJson(`/films/${id}`)
}
