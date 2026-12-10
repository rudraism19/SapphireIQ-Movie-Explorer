import { Route,Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import MoviePage from './pages/MoviePage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import DiscoverPage from './pages/DiscoverPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
export default function App(){
 return <div className="app-shell"><Header/><main><Routes>
  <Route path="/" element={<HomePage/>}/>
  <Route path="/discover" element={<DiscoverPage/>}/>
  <Route path="/search" element={<SearchPage/>}/>
  <Route path="/movie/:id" element={<MoviePage/>}/>
  <Route path="/favorites" element={<FavoritesPage/>}/>
  <Route path="*" element={<NotFoundPage/>}/>
 </Routes></main><footer className="site-footer"><span>SAPPHIRE<span className="footer-accent">IQ</span> / MOVIE EXPLORER</span><span>POWERED BY TMDB · BUILT FOR THE LOVE OF FILM</span></footer></div>;
}