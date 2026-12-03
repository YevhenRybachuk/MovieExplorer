import type { Movie, SavedMovie } from '../types'
export function toSavedMovie(movie: Movie, rating = 0, note = ''): SavedMovie { return { id: movie.id, title: movie.title, poster: movie.poster, genres: movie.genres, rating, note, savedAt: new Date().toISOString() } }
