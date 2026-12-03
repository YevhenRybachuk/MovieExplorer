import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation } from '@tanstack/react-query'
import { Check, Star } from 'lucide-react'
import { useLibraryStore } from '../store/useLibraryStore'
import { toSavedMovie } from '../data/movieMappers'
import type { Movie } from '../types'
const schema = z.object({ rating: z.coerce.number().min(1, 'Оціни від 1 до 10').max(10, 'Максимум — 10'), note: z.string().max(300, 'До 300 символів') })
type Values = z.infer<typeof schema>
export function RatingForm({ movie }: { movie: Movie }) {
  const saveRating = useLibraryStore(state => state.saveRating)
  const existing = useLibraryStore(state => state.ratings.find(item => item.id === movie.id))
  const form = useForm<z.input<typeof schema>, unknown, Values>({ resolver: zodResolver(schema), defaultValues: { rating: existing?.rating ?? 8, note: existing?.note ?? '' } })
  useEffect(() => { form.reset({ rating: existing?.rating ?? 8, note: existing?.note ?? '' }) }, [existing?.rating, existing?.note, form, movie.id])
  const mutation = useMutation<Values, Error, Values>({ mutationFn: async values => { await new Promise(resolve => setTimeout(resolve, 200)); saveRating(toSavedMovie(movie, values.rating, values.note)); return values } })
  return <section className="rating-panel"><div><h2>{existing ? 'Моя оцінка' : 'Оцінити фільм'}</h2><p>Збережи оцінку та коротку нотатку.</p></div><form onSubmit={form.handleSubmit(values => mutation.mutate(values))} className="rating-form"><label>Оцінка<input type="number" min="1" max="10" {...form.register('rating')}/>{form.formState.errors.rating && <small className="form-error">{form.formState.errors.rating.message}</small>}</label><label>Нотатка<textarea rows={2} placeholder="Що запам’яталося?" {...form.register('note')}/></label><button className="button button--primary" disabled={mutation.isPending}>{mutation.isPending ? 'Збереження…' : <><Star size={15}/> Зберегти</>}</button>{mutation.isSuccess && <span className="success"><Check size={15}/> Оцінку збережено</span>}</form></section>
}
