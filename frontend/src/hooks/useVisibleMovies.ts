import { useMemo, useReducer } from 'react'
import type { Movie } from '@/types/movie'
import { TMDB_GENRE_LABELS } from '@/utils/utils'
import { getVisibleMovies, type GenreFilter, type SortOrder } from '@/utils/movieSelectors'

type MovieFiltersState = {
  sortOrder: SortOrder
  selectedGenre: GenreFilter
  searchQuery: string
}

type MovieFiltersAction =
  | { type: 'setSort'; payload: SortOrder }
  | { type: 'setGenre'; payload: GenreFilter }
  | { type: 'setQuery'; payload: string }
  | { type: 'reset' }

const initialFiltersState: MovieFiltersState = {
  sortOrder: 'none',
  selectedGenre: 'all',
  searchQuery: '',
}

function movieFiltersReducer(
  state: MovieFiltersState,
  action: MovieFiltersAction
): MovieFiltersState {
  switch (action.type) {
    case 'setSort':
      return { ...state, sortOrder: action.payload }
    case 'setGenre':
      return { ...state, selectedGenre: action.payload }
    case 'setQuery':
      return { ...state, searchQuery: action.payload }
    case 'reset':
      return initialFiltersState
    default:
      return state
  }
}

export function useVisibleMovies(movies: Movie[]) {
  const [filters, dispatch] = useReducer(movieFiltersReducer, initialFiltersState)

  const genreOptions = useMemo(() => {
    const uniqueGenreIds = new Set<number>()
    for (const movie of movies) {
      for (const genreId of movie.genre_ids ?? []) {
        uniqueGenreIds.add(genreId)
      }
    }

    return [...uniqueGenreIds]
      .map((id) => ({ id, label: TMDB_GENRE_LABELS[id] ?? `Genre ${id}` }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }, [movies])

  const visibleMovies = useMemo(() => {
    return getVisibleMovies(movies, {
      genre: filters.selectedGenre,
      query: filters.searchQuery,
      sort: filters.sortOrder,
    })
  }, [movies, filters])

  return {
    visibleMovies,
    genreOptions,
    sortOrder: filters.sortOrder,
    selectedGenre: filters.selectedGenre,
    searchQuery: filters.searchQuery,
    setSortOrder: (sortOrder: SortOrder) => dispatch({ type: 'setSort', payload: sortOrder }),
    setSelectedGenre: (genre: GenreFilter) => dispatch({ type: 'setGenre', payload: genre }),
    setSearchQuery: (query: string) => dispatch({ type: 'setQuery', payload: query }),
    resetFilters: () => dispatch({ type: 'reset' }),
  }
}
