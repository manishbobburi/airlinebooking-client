import React, {useState, useEffect} from 'react';
import { FaArrowRightArrowLeft } from 'react-icons/fa6';
import { useFetch } from '../hooks';
import AirportSearch from './AirportSearch';

function FromToSelector(props) {
  const [airports, setAirports] = useState([]);
  const { data, loading, error } = useFetch('http://localhost:3000/api/v1/airports');

  useEffect(() => {
    setAirports(data?.data);
  }, [data]);

  return (
    <div className="flex items-center gap-5">
      {/* From */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">From</h3>
        <div className="bg-gray-100 rounded-2xl px-5 py-5">
          <p className="font-medium text-xl text-blue-900">
            <AirportSearch airports={airports} />           
          </p>
        </div>
      </div>

      {/* Icon */}
      <FaArrowRightArrowLeft className="text-3xl mt-5" />

      {/* To */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">To</h3>
        <div className="bg-gray-100 rounded-2xl px-5 py-5">
          <p className="font-medium text-xl text-blue-900">
            <AirportSearch airports={airports} />
          </p>
        </div>
      </div>
    </div>
  );
}

export default FromToSelector;
