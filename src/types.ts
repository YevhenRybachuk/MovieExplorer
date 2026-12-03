export interface Movie { id: number; title: string; year: number | null; genres: string[]; genreIds: number[]; rating: number | null; poster: string | null; summary: string }
export interface MovieDetails extends Movie { runtime: number | null; director: string | null; cast: { id: number; name: string; character: string; photo: string | null }[] }
export interface MovieGenre { id: number; name: string }
export interface MoviePage { movies: Movie[]; page: number; totalPages: number; totalResults: number }
export interface SavedMovie { id: number; title: string; poster: string | null; genres: string[]; rating: number; note: string; savedAt: string }
