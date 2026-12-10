import { useCallback } from 'react';
import { Compass,LoaderCircle } from 'lucide-react';
import MovieCard from '../components/MovieCard.jsx';
import { EmptyState,ErrorState,LoadingState } from '../components/States.jsx';
import useInfiniteMovies,{useSentinel} from '../hooks/useInfiniteMovies.js';
export default function DiscoverPage(){
 const {movies,loading,loadingMore,error,hasMore,loadMore,retryRequest}=useInfiniteMovies();
 const onIntersect=useCallback(()=>loadMore(),[loadMore]);
 const sentinel=useSentinel(onIntersect,!loading&&!loadingMore&&hasMore&&!error);
 return <div className="page-wrap inner-page"><div className="page-intro"><p className="eyebrow"><Compass size={14}/> THE FULL COLLECTION</p><h1>Explore the <em>unseen.</em></h1><p>Keep wandering. There’s always another story around the corner.</p></div>
 {loading&&movies.length===0&&<LoadingState label="Loading the collection"/>}
 {error&&<ErrorState message={error} onRetry={retryRequest}/>}
 {!loading&&!error&&movies.length===0&&<EmptyState/>}
 <div className="movie-grid">{movies.map(movie=><MovieCard key={movie.id} movie={movie}/>)}</div>
 {hasMore&&movies.length>0&&<div ref={sentinel} className="scroll-sentinel">{loadingMore?<><LoaderCircle className="spin" size={19}/> Loading more films</>:error?'': 'Keep scrolling to discover more'}</div>}
 {!hasMore&&movies.length>0&&<p className="end-of-list">YOU’VE REACHED THE END OF THIS COLLECTION</p>}
 </div>;
}