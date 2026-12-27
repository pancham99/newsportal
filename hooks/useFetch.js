import { useState, useEffect } from 'react';
import axios from 'axios';

const CACHE_TTL = 60 * 1000;
const requests = new Map(); // url -> { time, promise }

// Components asking for the same URL share one request for up to a minute.
function fetchShared(url) {
  const hit = requests.get(url);
  if (hit && Date.now() - hit.time < CACHE_TTL) return hit.promise;

  const promise = axios.get(url).then((res) => res.data);
  requests.set(url, { time: Date.now(), promise });
  promise.catch(() => requests.delete(url)); // let failed requests be retried
  return promise;
}

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchShared(url)
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) setError(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
