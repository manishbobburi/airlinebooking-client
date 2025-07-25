import React, { useState, useEffect } from 'react';

import { useFetch } from '../../hooks';

import FlightCard from './components/FlightCard';

function SearchResults() {
  const [searchResults, setSearchResults] = useState([]);

  const { data, loading, error } = useFetch('http://localhost:3000/api/v1/flights');

  useEffect(() => {
    if (data) {
      setSearchResults(data);
    }
  }, [data]);

  if (error) {
    return <div>Error Occured</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 md:px-20 lg:px-40">
      {searchResults.map((data) => (
        <FlightCard key={data.id} flight={data} onViewDetails={(flight) => console.log(flight)} />
      ))}
    </div>
  );
}

export default SearchResults;
