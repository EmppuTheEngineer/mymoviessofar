import type { Movie } from '@/types/movie'
import MovieCard from '@/components/cards/MovieCard'
import ActionBar from '@/components/ActionBar'
import { useVisibleMovies } from '@/hooks/useVisibleMovies'

const MainMoviesView = ({ movies }: { movies: Movie[] }) => {
  const {
    visibleMovies,
    genreOptions,
    sortOrder,
    selectedGenre,
    searchQuery,
    setSortOrder,
    setSelectedGenre,
    setSearchQuery,
  } = useVisibleMovies(movies)

  return (
    <>
      <ActionBar
        sortingOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        genreOptions={genreOptions}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />
      <ul className='movies-list'>
        {visibleMovies.map((m) => (
          <li key={m.id} className='movies-item'>
            <MovieCard movie={m} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default MainMoviesView
