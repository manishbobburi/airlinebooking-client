import React, {useState, useEffect} from 'react';
import { FaArrowRightArrowLeft } from 'react-icons/fa6';
import { useFetch } from '../hooks';
import AirportSearch from './AirportSearch';
import heroWorld from "../assets/hero-world.png";
import fromImg from "../assets/from-flight.82a0a4cc.svg"
import toImg from "../assets/to-flight.024189d2.svg"

function FromToSelector({ onChange }) {
  const [airports, setAirports] = useState([]);
  const { data, loading, error } = useFetch('http://localhost:3001/flightService/api/v1/airports/');

  useEffect(() => {
    setAirports(data?.data);
  }, [data?.data]);

  return (
    <div className="flex">
      <div className="flex rounded-lg rounded-r-none shadow px-3 py-1 w-[300px] border border-gray-300">
        <img src={fromImg} alt="from" className="" />
        <AirportSearch
          airports={airports}
          onSelect={(airport) => onChange('from', airport)}
          from="From where?"
        />
      </div>

      <div className="flex shadow px-3 py-1 w-[300px] border border-gray-300">
        <img src={toImg} alt="from" className="" />
        <AirportSearch
          airports={airports}
          onSelect={(airport) => onChange('from', airport)}
          from="Where to?"
        />
    </div>
    </div>
  );
}

export default FromToSelector;
