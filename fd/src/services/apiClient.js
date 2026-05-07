const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || `Request failed: ${res.status}`)
  }

  return res.json()
}

export function createContact(data) {
  return request('/api/contacts', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function getContacts() {
  return request('/api/contacts')
}

export function getItems() {
  return request('/api/items')
}

export function getItem(id) {
  return request(`/api/items/${id}`)
}

export function createItem(data) {
  return request('/api/items', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function getNotes() {
  return request('/api/notes')
}

export function createNote(data) {
  return request('/api/notes', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
