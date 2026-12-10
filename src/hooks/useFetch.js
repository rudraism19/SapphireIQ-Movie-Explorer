import { useEffect, useState } from 'react';
export function useFetch(request, dependencies=[]) {
  const [data,setData]=useState(null), [loading,setLoading]=useState(true), [error,setError]=useState('');
  useEffect(()=>{
    let active=true;
    setLoading(true); setError('');
    request().then(result=>{if(active)setData(result)}).catch(err=>{if(active)setError(err.message || 'Something went wrong.')}).finally(()=>{if(active)setLoading(false)});
    return ()=>{active=false};
  // request identity is intentionally controlled by dependencies passed by caller.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },dependencies);
  return {data,loading,error};
}