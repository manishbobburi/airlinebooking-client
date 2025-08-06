import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useFetch } from '../../../hooks';

import FlightCard from './FlightCard';

function SearchResults() {
  const [searchResults, setSearchResults] = useState([]);
  const [searchParams] = useSearchParams();

  const itinerary = searchParams.get('itinerary');
  const departure = searchParams.get('departure');
  const [day, month, year] = departure.split('/');

  const { data, loading, error } = useFetch(
    `http://localhost:3001/flightService/api/v1/flights?trips=${itinerary}&departure=${year}-${month}-${day}`
  );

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

  if (searchResults.length === 0) {
    return <div>No flights found</div>;
  }

  return (
    <div className="container mx-auto px-4 md:px-20 lg:px-40">
      {searchResults.map((data) => (
        <FlightCard key={data.id} flight={data} />
      ))}
    </div>
  );
}

export default SearchResults;
