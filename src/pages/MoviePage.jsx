import { useEffect,useState } from 'react';
import { ArrowLeft,CalendarDays,Clock3,Heart,Play,Star,Users } from 'lucide-react';
import { Link,useParams } from 'react-router-dom';
import { getMovie,imageUrl } from '../services/tmdb.js';
import { EmptyState,ErrorState,LoadingState } from '../components/States.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
const runtimeLabel=(mins)=>mins?Math.floor(mins/60)+'h '+mins%60+'m':'Runtime unavailable';
export default function MoviePage(){
  const {id}=useParams();
  const [movie,setMovie]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[retry,setRetry]=useState(0);
  const {isFavorite,toggleFavorite}=useFavorites();
  useEffect(()=>{let active=true;setLoading(true);setError('');getMovie(id).then(data=>{if(active)setMovie(data)}).catch(err=>{if(active)setError(err.message || 'Unable to load movie details.')}).finally(()=>{if(active)setLoading(false)});return ()=>{active=false}},[id,retry]);
  if(loading)return <div className="page-wrap"><LoadingState label="Opening the film file"/></div>;
  if(error)return <div className="page-wrap"><ErrorState message={error} onRetry={()=>setRetry(n=>n+1)}/></div>;
  if(!movie)return <div className="page-wrap"><EmptyState title="Film not found"/></div>;
  const trailer=movie.videos?.results?.find(v=>v.site==='YouTube'&&v.type==='Trailer') || movie.videos?.results?.find(v=>v.site==='YouTube');
  const cast=movie.credits?.cast?.slice(0,8)||[];
  const saved=isFavorite(movie.id);
  return <div className="movie-detail">
    <div className="detail-back"><Link to="/"><ArrowLeft size={16}/> Back to discovery</Link><span>FILM FILE / {String(movie.id).padStart(6,'0')}</span></div>
    <section className="detail-hero" style={{'--backdrop':movie.backdrop_path?`url(${imageUrl(movie.backdrop_path,'original')})`:'none'}}>
      <div className="detail-poster">{movie.poster_path?<img src={imageUrl(movie.poster_path,'w500')} alt={movie.title}/>:<div className="poster-placeholder">No poster available</div>}</div>
      <div className="detail-copy"><p className="eyebrow">FEATURE PRESENTATION</p><h1>{movie.title}</h1>{movie.tagline&&<p className="tagline">“{movie.tagline}”</p>}<div className="detail-stats"><span><Star size={15} fill="currentColor"/> {movie.vote_average?.toFixed(1)||'NR'} / 10</span><span><CalendarDays size={15}/> {(movie.release_date||'').slice(0,4)||'—'}</span><span><Clock3 size={15}/> {runtimeLabel(movie.runtime)}</span></div><div className="genre-list">{movie.genres?.map(g=><span key={g.id}>{g.name}</span>)}</div><p className="detail-overview">{movie.overview||'No synopsis is available for this title yet.'}</p><button className={`favorite-action ${saved?'saved':''}`} onClick={()=>toggleFavorite(movie)}><Heart size={16} fill={saved?'currentColor':'none'}/>{saved?'Saved to favourites':'Add to favourites'}</button></div>
    </section>
    {cast.length>0&&<section className="detail-section"><div className="section-heading"><div><p className="section-label">THE PEOPLE BEHIND THE STORY</p><h2><Users size={20}/> Cast & credits</h2></div></div><div className="cast-grid">{cast.map(person=><div className="cast-card" key={person.id}>{person.profile_path?<img src={imageUrl(person.profile_path,'w185')} alt={person.name}/>:<div className="cast-placeholder">{person.name?.slice(0,1)}</div>}<b>{person.name}</b><span>{person.character||'Cast'}</span></div>)}</div></section>}
    {trailer&&<section className="detail-section"><div className="section-heading"><div><p className="section-label">A FIRST LOOK</p><h2><Play size={19}/> Official trailer</h2></div></div><div className="trailer-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${trailer.key}`} title={`${movie.title} trailer`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy"/></div></section>}
  </div>;
}