import type { Movie } from '@/types/movie'

type moviesDataResponse = {
  results?: Movie[]
}
export async function fetchMoviesData(): Promise<Movie[]> {
  const res = await fetch('/api/rated-movies')
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data: moviesDataResponse = await res.json()
  return data.results ?? []
}