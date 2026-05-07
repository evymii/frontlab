import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'lab9:favorite-notes'

const FavoritesContext = createContext(null)

function readFromStorage() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function FavoritesProvider({ children }) {
  const [items, setItems] = useState(readFromStorage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addFavorite = (note) => {
    setItems((prev) =>
      prev.find((n) => n._id === note._id) ? prev : [...prev, note]
    )
  }

  const removeFavorite = (id) => {
    setItems((prev) => prev.filter((n) => n._id !== id))
  }

  const clearFavorites = () => setItems([])

  const isFavorite = (id) => items.some((n) => n._id === id)

  const totalCount = items.length

  const value = {
    items,
    totalCount,
    addFavorite,
    removeFavorite,
    clearFavorites,
    isFavorite,
  }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error('useFavorites() must be used inside <FavoritesProvider>')
  }
  return ctx
}
