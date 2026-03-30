import type { Movie } from '@/types/movie'

export type SortOrder = 'newest' | 'oldest' | 'none'
export type GenreFilter = 'all' | number

type MovieWithReleaseTs = {
  movie: Movie
  releaseTs: number
}

export function getVisibleMovies(
  movies: Movie[],
  filters: { genre: GenreFilter; query: string; sort: SortOrder }
): Movie[] {
  const genre = filters.genre
  const byGenre =
    genre === 'all'
      ? movies
      : movies.filter((m) => (m.genre_ids ?? []).includes(genre))
  const q = filters.query.trim().toLocaleLowerCase()
  const byQuery = q ? byGenre.filter((m) => m.title.toLocaleLowerCase().includes(q)) : byGenre
  const sort = filters.sort
  if (sort === 'none') return byQuery

  // Parse release timestamp once per movie before sorting comparisons.
  const withReleaseTs: MovieWithReleaseTs[] = byQuery.map((movie) => ({
    movie,
    releaseTs: movie.release_date ? Date.parse(movie.release_date) || 0 : 0,
  }))

  withReleaseTs.sort((a, b) => {
    return sort === 'newest' ? b.releaseTs - a.releaseTs : a.releaseTs - b.releaseTs
  })

  return withReleaseTs.map(({ movie }) => movie)
}