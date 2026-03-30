import type { Movie } from '@/types/movie'
import { Link } from 'react-router-dom'
import { posterUrlFromPath, slugFromMovie } from '@/utils/utils'


const MovieCard = ( { movie }: { movie: Movie } ) => {
    const slug = slugFromMovie(movie)
    const posterUrl = posterUrlFromPath(movie.poster_path)

    return (
        <Link to={`/movie/${slug}`} className="movie-card">
            <div className="movie-card-media">
                {posterUrl ? (
                    <img className="movie-poster" src={posterUrl} alt={`${movie.title} poster`} />
                ) : (
                    <div className="placeholder movie-placeholder">No poster image</div>
                )}
            </div>
        </Link>
    )
}

export default MovieCard
