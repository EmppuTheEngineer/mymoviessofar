import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import type { Movie } from '@/types/movie'
import { posterUrlFromPath, slugFromMovie } from '@/utils/utils'

type Props = {
  movies: Movie[]
}

const SingleMovieView = ({ movies }: Props) => {
  const { slug } = useParams<{ slug: string }>()

  const movie = useMemo(() => {
    if (!slug) return undefined
    return movies.find((m) => slugFromMovie(m) === slug)
  }, [movies, slug])



  if (!slug) return <p>Movie link is invalid.</p>
  if (!movie) {
    return (
      <div>
        <p>Movie not found.</p>
        <Link to="/">Back to list</Link>
      </div>
    )
  }

  const posterUrl = posterUrlFromPath(movie.poster_path)

  return (
    <div className="single-movie">
      <div className="movie-card-media single-movie-media">
        {posterUrl ? (
          <img
            className="movie-poster"
            src={posterUrl}
            alt={`${movie.title} poster`}
          />
        ) : (
          <div className="placeholder movie-placeholder">No poster image</div>
        )}
      </div>

      <div className="single-movie-content">
        <h2>{movie.title}</h2>
        <p>Rating: {movie.rating}</p>
        {movie.release_date ? <p>Released: {movie.release_date}</p> : null}
        <Link to="/">Back to list</Link>
      </div>
    </div>
  )
}

export default SingleMovieView