import { useCallback,useEffect,useRef,useState } from 'react';
import { getDiscover } from '../services/tmdb.js';
export default function useInfiniteMovies(){
 const [movies,setMovies]=useState([]),[page,setPage]=useState(1),[loading,setLoading]=useState(true),[loadingMore,setLoadingMore]=useState(false),[error,setError]=useState(''),[hasMore,setHasMore]=useState(true),[retry,setRetry]=useState(0);
 const requestPage=useCallback(async(nextPage,replace=false)=>{if(nextPage===1)setLoading(true);else setLoadingMore(true);setError('');try{const data=await getDiscover(nextPage);setMovies(current=>replace?data.results:[...current,...data.results]);setPage(nextPage);setHasMore(nextPage<(data.total_pages||1));}catch(err){setError(err.message||'Unable to load movies.');}finally{setLoading(false);setLoadingMore(false);}},[]);
 useEffect(()=>{requestPage(1,true)},[requestPage,retry]);
 const loadMore=useCallback(()=>{if(!loading&&!loadingMore&&!error&&hasMore)requestPage(page+1)},[loading,loadingMore,error,hasMore,requestPage,page]);
 const retryRequest=useCallback(()=>{if(movies.length)requestPage(page+1);else setRetry(n=>n+1)},[movies.length,page,requestPage]);
 return {movies,loading,loadingMore,error,hasMore,loadMore,retryRequest};
}
export function useSentinel(onIntersect,enabled=true){
 const ref=useRef(null);
 useEffect(()=>{const node=ref.current;if(!node||!enabled)return;const observer=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting)onIntersect()},{rootMargin:'350px'});observer.observe(node);return ()=>observer.disconnect()},[onIntersect,enabled]);
 return ref;
}