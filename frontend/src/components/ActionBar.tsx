import type { GenreFilter, SortOrder } from '@/utils/movieSelectors'

type GenreOption = {
    id: number
    label: string
}

type ActionBarProps = {
    sortingOrder: SortOrder
    onSortOrderChange: (sortOrder: SortOrder) => void
    selectedGenre: GenreFilter
    onGenreChange: (genre: GenreFilter) => void
    genreOptions: GenreOption[]
    searchQuery: string
    onSearchQueryChange: (query: string) => void
}

const ActionBar = ({
    sortingOrder,
    onSortOrderChange,
    selectedGenre,
    onGenreChange,
    genreOptions,
    searchQuery,
    onSearchQueryChange,
}: ActionBarProps) => {
  return (
    <div>
        <div>
            <label htmlFor="sort-select">Sort by date: </label>
            <select
                id="sort-select"
                value={sortingOrder}
                onChange={(e) => onSortOrderChange(e.target.value as SortOrder)}
            >
                <option value="none">No sorting</option>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
            </select>
        </div>
        <div>
            <label htmlFor="genre-select">Filter by genre: </label>
            <select
                id="genre-select"
                value={String(selectedGenre)}
                onChange={(e) => onGenreChange(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            >
                <option value="all">All genres</option>
                {genreOptions.map((genre) => (
                    <option key={genre.id} value={genre.id}>
                        {genre.label}
                    </option>
                ))}
            </select>
        </div>
        <div>
            <label htmlFor="movie-search">Search by title: </label>
            <input
                id="movie-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Write movie title"
            />
        </div>

    </div>
  )
}

export default ActionBar
