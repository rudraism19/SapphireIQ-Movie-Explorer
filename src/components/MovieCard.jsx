import { Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageUrl } from '../services/tmdb.js';
import { useFavorites } from '../context/FavoritesContext.jsx';
export default function MovieCard({movie}){
  const {isFavorite,toggleFavorite}=useFavorites();
  const saved=isFavorite(movie.id);
  return <article className="movie-card">
    <Link to={`/movie/${movie.id}`} className="poster-link" aria-label={`View ${movie.title || movie.name}`}>
      {movie.poster_path?<img src={imageUrl(movie.poster_path)} alt={movie.title || movie.name} loading="lazy"/>:<div className="poster-placeholder">No poster</div>}
      <span className="poster-rating"><Star size={12} fill="currentColor"/>{movie.vote_average ? movie.vote_average.toFixed(1) : 'NR'}</span>
    </Link>
    <button className={`favorite-toggle ${saved?'is-saved':''}`} onClick={()=>toggleFavorite(movie)} aria-label={saved?'Remove from favourites':'Add to favourites'}><Heart size={16} fill={saved?'currentColor':'none'}/></button>
    <div className="movie-meta"><Link to={`/movie/${movie.id}`} className="movie-title">{movie.title || movie.name}</Link><span>{(movie.release_date || movie.first_air_date || '').slice(0,4) || 'Release date unknown'}</span></div>
  </article>;
}