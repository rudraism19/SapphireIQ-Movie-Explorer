import { createContext,useContext,useEffect,useMemo,useState } from 'react';
const FavoritesContext=createContext(null);
const STORAGE_KEY='sapphireiq-movie-favorites';
function readSaved(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')}catch{return []}}
export function FavoritesProvider({children}){
  const [favorites,setFavorites]=useState(readSaved);
  useEffect(()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(favorites))}catch{ /* Storage may be unavailable in private browsing. */ }},[favorites]);
  const toggleFavorite=(movie)=>setFavorites(current=>current.some(item=>item.id===movie.id)?current.filter(item=>item.id!==movie.id):[movie,...current]);
  const isFavorite=(id)=>favorites.some(movie=>movie.id===id);
  const value=useMemo(()=>({favorites,toggleFavorite,isFavorite}),[favorites]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
export function useFavorites(){const value=useContext(FavoritesContext);if(!value)throw new Error('useFavorites must be used within FavoritesProvider');return value;}
