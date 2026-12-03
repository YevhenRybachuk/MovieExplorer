import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, Clock3, Star } from 'lucide-react'
import { moviesRepository } from '../data/moviesRepository'
import { useLibraryStore } from '../store/useLibraryStore'
import { toSavedMovie } from '../data/movieMappers'
import { ErrorState, Loading } from '../components/States'
import { RatingForm } from './RatingForm'
export function DetailPage() {
  const id = Number(useParams().id)
  const genresQuery = useQuery({ queryKey: ['genres'], queryFn: ({ signal }) => moviesRepository.genres(signal), staleTime: 1000 * 60 * 60 })
  const detail = useQuery({ queryKey: ['movie', id], queryFn: ({ signal }) => moviesRepository.detail(id, genresQuery.data ?? [], signal), enabled: genresQuery.isSuccess && Number.isInteger(id), staleTime: 1000 * 60 * 5 })
  const saved = useLibraryStore(state => state.watchlist.some(item => item.id === id))
  const toggle = useLibraryStore(state => state.toggleWatchlist)
  if (genresQuery.isError) return <ErrorState error={genresQuery.error} onRetry={() => genresQuery.refetch()}/>
  if (detail.isPending) return <Loading label="Завантаження фільму"/>
  if (detail.isError || !detail.data) return <ErrorState error={detail.error} onRetry={() => detail.refetch()}/>
  const movie = detail.data
  return <article className="detail-page"><Link to="/" className="back-link"><ArrowLeft size={16}/> До каталогу</Link><div className="detail"><div className="detail__poster">{movie.poster ? <img src={movie.poster} alt={`Постер фільму ${movie.title}`}/> : <div className="show-card__placeholder">{movie.title}</div>}</div><div className="detail__content"><span className="eyebrow">{movie.genres.join(' · ')}</span><h1>{movie.title}</h1><div className="detail__facts"><span>{movie.year ?? 'Рік невідомий'}</span>{movie.runtime && <span><Clock3 size={15}/>{movie.runtime} хв</span>}{movie.rating && <span className="movie-rating"><Star size={15} fill="currentColor"/>{movie.rating}/10</span>}</div>{movie.director && <p className="detail__director">Режисер: {movie.director}</p>}<p className="detail__summary">{movie.summary || 'Опис цього фільму поки недоступний.'}</p><button className="button button--primary" onClick={() => toggle(toSavedMovie(movie))}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'}/>{saved ? 'У watchlist' : 'Додати у watchlist'}</button></div></div>{movie.cast.length > 0 && <section className="cast"><h2>Акторський склад</h2><div className="cast__list">{movie.cast.map(actor => <div className="cast__person" key={actor.id}>{actor.photo ? <img src={actor.photo} alt="" loading="lazy"/> : <div className="cast__avatar">{actor.name[0]}</div>}<b>{actor.name}</b><span>{actor.character}</span></div>)}</div></section>}<RatingForm movie={movie}/></article>
}
