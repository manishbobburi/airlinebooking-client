import React, {useState, useEffect} from 'react';
import { FaArrowRightArrowLeft } from 'react-icons/fa6';
import { useFetch } from '../hooks';
import AirportSearch from './AirportSearch';

function FromToSelector({ onChange }) {
  const [airports, setAirports] = useState([]);
  const { data, loading, error } = useFetch('http://localhost:3001/flightService/api/v1/airports/');

  useEffect(() => {
    setAirports(data?.data);
  }, [data?.data]);

  return (
    <div className="flex items-center gap-5">
      {/* From */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">From</h3>
        <div className="bg-gray-100 rounded-2xl px-5 py-5">
          <AirportSearch airports={airports} onSelect={(airport) => onChange('from', airport)} />
        </div>
      </div>

      {/* Icon */}
      <FaArrowRightArrowLeft className="text-3xl mt-5" />

      {/* To */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">To</h3>
        <div className="bg-gray-100 rounded-2xl px-5 py-5">
          <AirportSearch airports={airports} onSelect={(airport) => onChange('to', airport)} />
        </div>
      </div>
    </div>
  );
}

export default FromToSelector;
