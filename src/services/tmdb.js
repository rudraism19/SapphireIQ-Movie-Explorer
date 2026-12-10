const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export class TmdbError extends Error {
  constructor(message, status=0) { super(message); this.name='TmdbError'; this.status=status; }
}
export async function tmdb(path, params={}) {
  if (!API_KEY || API_KEY === 'your_tmdb_api_key_here') {
    throw new TmdbError('Add your TMDB API key to the .env file to load live movie data.');
  }
  const url = new URL(`${BASE_URL}${path}`);
  url.search = new URLSearchParams({ ...params, api_key:API_KEY, language:'en-US' });
  let response;
  try { response = await fetch(url); }
  catch { throw new TmdbError('Network error. Check your connection and try again.'); }
  if (!response.ok) {
    let message = 'TMDB could not complete the request.';
    try { const body=await response.json(); message=body.status_message || message; } catch {}
    throw new TmdbError(message,response.status);
  }
  return response.json();
}
export const imageUrl = (path,size='w500') => path ? `https://image.tmdb.org/t/p/${size}${path}` : '';
export const getTrending = (page=1) => tmdb('/trending/movie/week',{page:String(page)});
export const getPopular = (page=1) => tmdb('/movie/popular',{page:String(page)});
export const searchMovies = (query,page=1) => tmdb('/search/movie',{query,page:String(page),include_adult:'false'});
export const getMovie = (id) => tmdb(`/movie/${id}`,{append_to_response:'videos,credits'});
export const getDiscover = (page=1) => tmdb('/discover/movie',{page:String(page),sort_by:'popularity.desc',include_adult:'false'});
