const BASE = 'https://jsonplaceholder.typicode.com'

export async function getTasks(limit = 8) {
  const res = await fetch(`${BASE}/todos?_limit=${limit}`)
  if (!res.ok) throw new Error(`Failed to load tasks (${res.status})`)
  return res.json()
}
