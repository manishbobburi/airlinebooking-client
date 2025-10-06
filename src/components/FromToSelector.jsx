import React, {useState, useEffect} from 'react';
import { useFetch } from '../hooks';
import AirportSearch from './AirportSearch';
import fromImg from "../assets/from-flight.82a0a4cc.svg"
import toImg from "../assets/to-flight.024189d2.svg"

function FromToSelector({ onChange }) {
  const [airports, setAirports] = useState([]);
  const { data, loading, error } = useFetch('http://localhost:3001/flightService/api/v1/airports/');

  useEffect(() => {
    setAirports(data?.data);
  }, [data?.data]);

  return (
    <div className="grid grid-cols-1 gap-y-2 lg:flex lg:gap-6">
      <div className="flex rounded-lg sm:min-w-5xs lg:min-w-3xs shadow px-3 py-1 border border-gray-300">
        <img src={fromImg} alt="from" className="" />
        <AirportSearch
          airports={airports}
          onSelect={(airport) => onChange('from', airport)}
          from="From where?"
        />
      </div>

      <div className="flex rounded-lg sm:min-w-5xs lg:min-w-3xs shadow px-3 py-1 border border-gray-300">
        <img src={toImg} alt="from" className="" />
        <AirportSearch
          airports={airports}
          onSelect={(airport) => onChange('to', airport)}
          from="Where to?"
        />
    </div>
    </div>
  );
}

export default FromToSelector;
