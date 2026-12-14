import { useEffect, useState } from 'react';

const useFetch = (url, enabled = true) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    setData(null);
    setError(null);

    fetch(url, {
      method: 'GET',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          const fetchError = new Error(`Request failed: ${response.status}`);
          fetchError.status = response.status;
          throw fetchError;
        }
        return response.json();
      })
      .then(setData)
      .catch((fetchError) => {
        if (!controller.signal.aborted) {
          setError(fetchError);
        }
      });

    return () => controller.abort();
  }, [url, enabled]);

  return [data, error];
};

export default useFetch;
