type Movie = {
    id: number;
    title: string;
    rating: number;
    release_date?: string;
    poster_path?: string;
    genre_ids?: number[];
  }

export type { Movie };