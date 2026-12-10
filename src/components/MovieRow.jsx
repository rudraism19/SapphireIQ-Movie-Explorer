import { ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard.jsx';
export default function MovieRow({title,items=[],description}){
  if(!items.length)return null;
  return <section className="movie-section"><div className="section-heading"><div><p className="section-label">CURATED FOR YOU</p><h2>{title}</h2>{description&&<p className="section-description">{description}</p>}</div><span className="section-count">{String(items.length).padStart(2,'0')} FILMS <ChevronRight size={14}/></span></div>
    <div className="movie-row">{items.map(movie=><MovieCard key={movie.id} movie={movie}/>)}</div>
  </section>;
}