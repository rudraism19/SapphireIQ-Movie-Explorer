import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import MovieCard from '../components/MovieCard.jsx';
import { EmptyState,ErrorState,LoadingState } from '../components/States.jsx';
import useDebounce from '../hooks/useDebounce.js';
import { searchMovies } from '../services/tmdb.js';
export default function SearchPage(){
  const [query,setQuery]=useState('');
  const [results,setResults]=useState([]);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState('');
  const [searched,setSearched]=useState(false);
  const [requestKey,setRequestKey]=useState(0);
  const debounced=useDebounce(query.trim(),500);
  useEffect(()=>{
    let active=true;
    if(!debounced){setResults([]);setError('');setLoading(false);setSearched(false);return ()=>{active=false};}
    setLoading(true);setError('');setSearched(true);
    searchMovies(debounced).then(data=>{if(active)setResults(data.results || [])}).catch(err=>{if(active)setError(err.message || 'Search failed.')}).finally(()=>{if(active)setLoading(false)});
    return ()=>{active=false};
  },[debounced,requestKey]);
  return <div className="page-wrap inner-page">
    <div className="page-intro"><p className="eyebrow">FIND YOUR NEXT FAVOURITE</p><h1>Search the <em>story.</em></h1><p>One title can take you somewhere unexpected.</p></div>
    <label className="search-box"><Search size={21}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search movies by title..." autoFocus/><span className="search-hint">LIVE SEARCH</span>{query&&<button type="button" aria-label="Clear search" onClick={()=>setQuery('')}><X size={18}/></button>}</label>
    {loading&&<LoadingState label="Searching the catalogue"/>}
    {error&&<ErrorState message={error} onRetry={()=>setRequestKey(k=>k+1)}/>}
    {!loading&&!error&&searched&&results.length===0&&<EmptyState title="No matching films" message={`We couldn't find a movie matching “${debounced}”. Try another title.`}/>}
    {!loading&&!error&&results.length>0&&<><div className="results-heading"><h2>Search results</h2><span>{results.length} TITLES</span></div><div className="movie-grid">{results.map(movie=><MovieCard key={movie.id} movie={movie}/>)}</div></>}
    {!query&&!loading&&<div className="search-prompt"><span>TIP / 001</span><p>Try a title like <button onClick={()=>setQuery('Interstellar')}>Interstellar</button>, <button onClick={()=>setQuery('Dune')}>Dune</button>, or <button onClick={()=>setQuery('The Dark Knight')}>The Dark Knight</button>.</p></div>}
  </div>;
}