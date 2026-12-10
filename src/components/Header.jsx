import { Film, Heart, Search } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
export default function Header(){
  return <header className="site-header"><Link to="/" className="brand"><span className="brand-icon"><Film size={19}/></span><span>Sapphire<span>IQ</span></span></Link>
    <nav className="main-nav"><NavLink to="/" end>Discover</NavLink><NavLink to="/search">Search</NavLink><NavLink to="/favorites" className="nav-favorites"><Heart size={15}/> Favourites</NavLink></nav>
    <Link to="/search" className="header-search" aria-label="Search movies"><Search size={18}/></Link>
  </header>;
}