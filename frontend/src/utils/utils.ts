import type { Movie } from '@/types/movie'

export const slugFromTitle = (title: string, year: string) => {
  const normalizedTitle = title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  const normalizedYear = year.trim().slice(0, 4).replace(/[^0-9]/g, '')
  return normalizedYear ? `${normalizedTitle}-${normalizedYear}` : normalizedTitle
}

export const slugFromMovie = (movie: Pick<Movie, 'id' | 'title' | 'release_date'>) => {
  const baseSlug = slugFromTitle(movie.title, movie.release_date ?? '')
  return `${baseSlug}-${movie.id}`
}

export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/'

export const posterUrlFromPath = (posterPath?: string, size: string = 'w154') => {
  return posterPath ? `${TMDB_IMAGE_BASE_URL}${size}${posterPath}` : undefined
}

export const TMDB_GENRE_LABELS: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Science Fiction',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
}