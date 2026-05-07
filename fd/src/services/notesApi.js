const BASE = 'https://jsonplaceholder.typicode.com'

export async function getNotes(limit = 6) {
  const res = await fetch(`${BASE}/posts?_limit=${limit}`)
  if (!res.ok) throw new Error(`Failed to load notes (${res.status})`)
  return res.json()
}
