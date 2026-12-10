import { Heart } from 'lucide-react';
import MovieCard from '../components/MovieCard.jsx';
import { EmptyState } from '../components/States.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
export default function FavoritesPage(){
 const {favorites}=useFavorites();
 return <div className="page-wrap inner-page"><div className="page-intro"><p className="eyebrow">YOUR PERSONAL COLLECTION</p><h1>Saved <em>stories.</em></h1><p>Every film worth keeping close, all in one place.</p></div>
 {favorites.length?<><div className="results-heading"><h2><Heart size={18}/> Your favourites</h2><span>{favorites.length} SAVED</span></div><div className="movie-grid">{favorites.map(movie=><MovieCard key={movie.id} movie={movie}/>)}</div></>:<EmptyState title="Your collection starts here" message="Tap the heart on any movie poster to save it to your favourites."/>}</div>;
}