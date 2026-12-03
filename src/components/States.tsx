import { LoaderCircle, RotateCw, Clapperboard } from 'lucide-react'
export function Loading({ label = 'Завантажуємо добірку' }: { label?: string }) { return <div className="state-box"><LoaderCircle className="spin" size={30}/><p>{label}</p></div> }
export function ErrorState({ onRetry, error }: { onRetry: () => void; error?: Error | null }) { return <div className="state-box"><Clapperboard size={34}/><h2>Не вдалося завантажити</h2><p>{error?.message ?? 'Перевір з’єднання і спробуй ще раз.'}</p><button className="button button--light" onClick={onRetry}><RotateCw size={15}/> Спробувати знову</button></div> }
export function EmptyState({ title, body }: { title: string; body: string }) { return <div className="state-box"><Clapperboard size={34}/><h2>{title}</h2><p>{body}</p></div> }
