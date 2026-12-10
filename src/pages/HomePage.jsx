import { useCallback, useState } from 'react';
import { ArrowDown, Clapperboard, Sparkles } from 'lucide-react';
import MovieRow from '../components/MovieRow.jsx';
import { ErrorState, LoadingState } from '../components/States.jsx';
import { getPopular,getTrending } from '../services/tmdb.js';
import { useFetch } from '../hooks/useFetch.js';
export default function HomePage(){
  const [refresh,setRefresh]=useState(0);
  const trendingRequest=useCallback(()=>getTrending(1),[refresh]);
  const popularRequest=useCallback(()=>getPopular(1),[refresh]);
  const trending=useFetch(trendingRequest,[trendingRequest]);
  const popular=useFetch(popularRequest,[popularRequest]);
  const retry=()=>setRefresh(value=>value+1);
  return <div className="page-wrap">
    <section className="hero">
      <div className="hero-content"><p className="eyebrow"><Sparkles size={14}/> THE CINEMA, REIMAGINED</p><h1>Stories worth<br/><em>staying in for.</em></h1><p className="hero-copy">Find your next favourite film. Explore what’s trending, revisit the classics, and let the next story find you.</p><a className="hero-cta" href="#trending">Explore collection <ArrowDown size={16}/></a></div>
      <div className="hero-visual"><div className="hero-frame frame-back"><span>01 / CINEMA</span></div><div className="hero-frame frame-front"><Clapperboard size={35}/><span>YOUR NEXT FILM<br/>STARTS HERE</span></div><div className="hero-orbit"/></div>
      <div className="hero-index">S / 01</div>
    </section>
    {(trending.loading||popular.loading)&&<LoadingState label="Curating your movie collection"/>}
    {trending.error&&<ErrorState message={trending.error} onRetry={retry}/>}
    {popular.error&&!trending.error&&<ErrorState message={popular.error} onRetry={retry}/>}
    {trending.data&&<div id="trending"><MovieRow title="Trending this week" description="The films everyone is talking about." items={trending.data.results || []}/></div>}
    {popular.data&&<MovieRow title="Popular right now" description="A crowd-pleasing place to start." items={popular.data.results || []}/>}
  </div>;
}