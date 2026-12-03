import { Link } from 'react-router-dom'
import { Bookmark, Star, Trash2 } from 'lucide-react'
import { useLibraryStore } from '../store/useLibraryStore'
import { EmptyState } from '../components/States'
export function WatchlistPage() {
  const list = useLibraryStore(state => state.watchlist)
  const toggle = useLibraryStore(state => state.toggleWatchlist)
  return <section className="collection-page"><h1>Watchlist</h1><p>Фільми, які хочеш подивитися.</p>{list.length ? <div className="grid">{list.map(movie => <article className="show-card" key={movie.id}><Link to={`/movies/${movie.id}`} className="show-card__poster">{movie.poster ? <img src={movie.poster} alt={`Постер ${movie.title}`}/> : <div className="show-card__placeholder">{movie.title}</div>}</Link><div className="show-card__info"><Link to={`/movies/${movie.id}`} className="show-card__title">{movie.title}</Link><p>{movie.genres.join(', ')}</p><button className="text-button" onClick={() => toggle(movie)}><Bookmark size={14}/> Прибрати</button></div></article>)}</div> : <EmptyState title="Watchlist порожній" body="Додавай фільми з каталогу, щоб зберегти їх тут."/>}</section>
}
export function JournalPage() {
  const ratings = useLibraryStore(state => state.ratings)
  const remove = useLibraryStore(state => state.removeRating)
  return <section className="collection-page"><h1>Мій журнал</h1><p>Твої оцінки та нотатки про переглянуті фільми.</p>{ratings.length ? <div className="journal-list">{ratings.map(movie => <article className="journal-row" key={movie.id}><Link to={`/movies/${movie.id}`} className="journal-row__poster">{movie.poster && <img src={movie.poster} alt=""/>}</Link><div className="journal-row__info"><Link to={`/movies/${movie.id}`}><h3>{movie.title}</h3></Link><p>{movie.genres.join(' · ')}</p>{movie.note && <blockquote>{movie.note}</blockquote>}</div><span className="journal-row__rating"><Star size={16} fill="currentColor"/>{movie.rating}/10</span><button className="icon-button" aria-label={`Видалити оцінку ${movie.title}`} onClick={() => remove(movie.id)}><Trash2 size={17}/></button></article>)}</div> : <EmptyState title="Журнал порожній" body="Відкрий фільм і збережи першу оцінку."/>}</section>
}
