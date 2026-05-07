import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { useEffect, useState } from 'react'
import { getTasks } from '../src/services/tasksApi'

// Mock the entire service module
vi.mock('../src/services/tasksApi', () => ({
  getTasks: vi.fn(),
}))

// A small component that exercises the service
function ItemsList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getTasks()
      .then(setItems)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>
  return (
    <ul>
      {items.map((it) => (
        <li key={it.id}>{it.title}</li>
      ))}
    </ul>
  )
}

describe('ItemsList — service mocking', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders items returned by the mocked service', async () => {
    getTasks.mockResolvedValueOnce([
      { id: 1, title: 'First task' },
      { id: 2, title: 'Second task' },
    ])

    render(<ItemsList />)

    await waitFor(() => {
      expect(screen.getByText('First task')).toBeInTheDocument()
    })
    expect(screen.getByText('Second task')).toBeInTheDocument()
    expect(getTasks).toHaveBeenCalledTimes(1)
  })

  it('shows error message when service rejects', async () => {
    getTasks.mockRejectedValueOnce(new Error('Network down'))

    render(<ItemsList />)

    await waitFor(() => {
      expect(screen.getByText(/Network down/)).toBeInTheDocument()
    })
  })
})
