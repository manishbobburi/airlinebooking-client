import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    let isMounted = true;

  async  function fetchData() {
      try {
        const res = await axios.get(url, {
          headers: {
            'x-access-token': token,
          },
        });
        if (isMounted) {
          setData(res.data);
          setLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          setError(error);
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
