import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { moviesRepository } from '../data/moviesRepository'
import { MovieCard } from '../components/MovieCard'
import { EmptyState, ErrorState, Loading } from '../components/States'
const schema = z.object({ query: z.string().max(80, 'Максимум 80 символів') })
type Values = z.infer<typeof schema>
export function BrowsePage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const genre = params.get('genre') ?? ''
  const sort = params.get('sort') ?? 'popularity.desc'
  const page = Math.max(1, Number(params.get('page') ?? 1))
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { query } })
  const genresQuery = useQuery({ queryKey: ['genres'], queryFn: ({ signal }) => moviesRepository.genres(signal), staleTime: 1000 * 60 * 60 })
  const genreId = genresQuery.data?.find(item => item.name === genre)?.id
  const catalog = useQuery({ queryKey: ['movies', query, genreId, sort, page], queryFn: ({ signal }) => moviesRepository.list({ query, genreId, sort, page }, genresQuery.data ?? [], signal), enabled: genresQuery.isSuccess, staleTime: 1000 * 60 * 5 })
  const movies = catalog.data?.movies ?? []
  const totalPages = catalog.data?.totalPages ?? 1
  const update = (key: string, value: string) => { const next = new URLSearchParams(params); if (value) next.set(key, value); else next.delete(key); if (key !== 'page') next.delete('page'); setParams(next) }
  const genres = genresQuery.data ?? []

  return <section className="catalog-page">
    <div className="page-heading"><div><h1>Фільми</h1><p>Знайди фільм для наступного вечора.</p></div><form className="search" onSubmit={form.handleSubmit(({ query: value }) => update('q', value.trim()))}><Search size={17}/><input {...form.register('query')} placeholder="Пошук фільму" aria-label="Пошук фільму"/><button type="submit">Шукати</button></form></div>
    {form.formState.errors.query && <p className="form-error">{form.formState.errors.query.message}</p>}
    <div className="toolbar"><span>{catalog.data ? `${catalog.data.totalResults} фільмів` : 'Каталог'}</span><div><select aria-label="Фільтр за жанром" value={genre} onChange={event => update('genre', event.target.value)}><option value="">Усі жанри</option>{genres.map(item => <option key={item.id} value={item.name}>{item.name}</option>)}</select><select aria-label="Сортування" value={sort} onChange={event => update('sort', event.target.value)}><option value="popularity.desc">Популярні</option><option value="vote_average.desc">За рейтингом</option><option value="primary_release_date.desc">Новіші</option></select></div></div>
    {genresQuery.isError ? <ErrorState error={genresQuery.error} onRetry={() => genresQuery.refetch()}/> : catalog.isPending || genresQuery.isPending ? <Loading label="Завантаження фільмів"/> : catalog.isError ? <ErrorState error={catalog.error} onRetry={() => catalog.refetch()}/> : movies.length ? <><div className="grid">{movies.map(movie => <MovieCard key={movie.id} movie={movie}/>)}</div><div className="pagination"><button className="button button--outline" disabled={page <= 1} onClick={() => update('page', String(page - 1))}>Назад</button><span>{page} / {totalPages}</span><button className="button button--outline" disabled={page >= totalPages} onClick={() => update('page', String(page + 1))}>Далі</button></div></> : <EmptyState title="Фільмів не знайдено" body="Зміни пошуковий запит або фільтр."/>}
  </section>
}
