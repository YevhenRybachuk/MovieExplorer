import { Link } from 'react-router-dom'
import { Bookmark, Star } from 'lucide-react'
import { useLibraryStore } from '../store/useLibraryStore'
import { toSavedMovie } from '../data/movieMappers'
import type { Movie } from '../types'
export function MovieCard({ movie }: { movie: Movie }) {
  const saved = useLibraryStore(state => state.watchlist.some(item => item.id === movie.id))
  const toggle = useLibraryStore(state => state.toggleWatchlist)
  return <article className="show-card"><Link to={`/movies/${movie.id}`} className="show-card__poster">{movie.poster ? <img src={movie.poster} alt={`Постер ${movie.title}`} loading="lazy"/> : <div className="show-card__placeholder">{movie.title}</div>}<span className="show-card__rating"><Star size={13} fill="currentColor"/>{movie.rating ?? '—'}</span></Link><button className={`show-card__save ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Прибрати зі списку' : 'Додати у watchlist'} onClick={() => toggle(toSavedMovie(movie))}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/></button><div className="show-card__info"><Link to={`/movies/${movie.id}`} className="show-card__title">{movie.title}</Link><p>{movie.year ?? 'Рік невідомий'} <span>·</span> {movie.genres.slice(0, 2).join(', ') || 'Без жанру'}</p></div></article>
}
