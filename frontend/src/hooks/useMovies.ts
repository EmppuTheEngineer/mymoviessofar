import { useEffect, useState } from 'react'
import type { Movie } from '@/types/movie'
import { fetchMoviesData } from '@/api/moviesData'

type State = {
  movies: Movie[]
  loading: boolean
  error: string | null
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message
  if (typeof error === 'string' && error.trim()) return error
  return 'Unknown error'
}

export function useMovies(): State {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    let isMounted = true
    fetchMoviesData()
      .then((data) => {
        if (!isMounted) return
        setMovies(data)
      })
      .catch((error: unknown) => {
        if (!isMounted) return
        console.error('Movie data fetch failed:', error)
        setError(`Movie data fetch failed: ${getErrorMessage(error)}`)
      })
      .finally(() => {
        if (!isMounted) return
        setLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [])
  return { movies, loading, error }
}