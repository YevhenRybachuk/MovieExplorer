import type { Movie, MovieDetails, MovieGenre, MoviePage } from '../types'

const API_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p'
const TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN
type ApiMovie = { id: number; title: string; release_date?: string; genre_ids?: number[]; genres?: { id: number; name: string }[]; vote_average?: number; poster_path?: string | null; overview?: string; runtime?: number | null; credits?: { cast?: { id: number; name: string; character: string; profile_path?: string | null }[]; crew?: { job: string; name: string }[] } }
type ApiPage = { page: number; total_pages: number; total_results: number; results: ApiMovie[] }

async function request<T>(path: string, params: Record<string, string | number | boolean | undefined> = {}, signal?: AbortSignal): Promise<T> {
  if (!TOKEN) throw new Error('Додай VITE_TMDB_ACCESS_TOKEN у файл .env, щоб завантажити фільми.')
  const url = new URL(`${API_URL}${path}`)
  Object.entries(params).forEach(([key, value]) => { if (value !== undefined && value !== '') url.searchParams.set(key, String(value)) })
  const response = await fetch(url, { signal, headers: { Authorization: `Bearer ${TOKEN}`, accept: 'application/json' } })
  if (!response.ok) throw new Error(response.status === 401 ? 'TMDB не прийняв токен. Перевір VITE_TMDB_ACCESS_TOKEN у файлі .env.' : `Помилка TMDB (${response.status}).`)
  return response.json() as Promise<T>
}
function mapMovie(item: ApiMovie, genres: MovieGenre[] = []): Movie {
  const ids = item.genre_ids ?? item.genres?.map(genre => genre.id) ?? []
  return { id: item.id, title: item.title, year: Number(item.release_date?.slice(0, 4)) || null, genres: ids.map(id => genres.find(genre => genre.id === id)?.name).filter((name): name is string => Boolean(name)), genreIds: ids, rating: item.vote_average ?? null, poster: item.poster_path ? `${IMAGE_URL}/w500${item.poster_path}` : null, summary: item.overview ?? '' }
}
export const moviesRepository = {
  genres: async (signal?: AbortSignal): Promise<MovieGenre[]> => (await request<{ genres: MovieGenre[] }>('/genre/movie/list', { language: 'uk-UA' }, signal)).genres,
  list: async (params: { query: string; genreId?: number; sort: string; page: number }, genres: MovieGenre[], signal?: AbortSignal): Promise<MoviePage> => {
    const query = params.query.trim()
    const path = query ? '/search/movie' : '/discover/movie'
    const result = await request<ApiPage>(path, query
      ? { query, page: params.page, include_adult: false, language: 'uk-UA' }
      : { page: params.page, with_genres: params.genreId, sort_by: params.sort, include_adult: false, language: 'uk-UA' }, signal)
    const movies = result.results.map(item => mapMovie(item, genres))
    const filtered = query && params.genreId ? movies.filter(movie => movie.genreIds.includes(params.genreId!)) : movies
    return { movies: filtered, page: result.page, totalPages: Math.min(result.total_pages, 500), totalResults: result.total_results }
  },
  detail: async (id: number, genres: MovieGenre[], signal?: AbortSignal): Promise<MovieDetails> => {
    const movie = await request<ApiMovie>(`/movie/${id}`, { language: 'uk-UA', append_to_response: 'credits' }, signal)
    return { ...mapMovie(movie, genres), runtime: movie.runtime ?? null, director: movie.credits?.crew?.find(person => person.job === 'Director')?.name ?? null, cast: (movie.credits?.cast ?? []).slice(0, 8).map(person => ({ id: person.id, name: person.name, character: person.character, photo: person.profile_path ? `${IMAGE_URL}/w185${person.profile_path}` : null })) }
  },
}
