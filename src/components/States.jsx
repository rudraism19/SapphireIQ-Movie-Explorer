import { Film, LoaderCircle, RefreshCw } from 'lucide-react';
export function LoadingState({label='Loading movies'}){return <div className="state-block"><LoaderCircle className="spin" size={28}/><p>{label}</p></div>}
export function ErrorState({message,onRetry}){return <div className="state-block error-state"><Film size={30}/><h3>Something interrupted the screening</h3><p>{message}</p>{onRetry&&<button className="outline-button" onClick={onRetry}><RefreshCw size={14}/> Try again</button>}</div>}
export function EmptyState({title='No movies found',message='Try changing your search or check back later.'}){return <div className="state-block"><Film size={30}/><h3>{title}</h3><p>{message}</p></div>}
