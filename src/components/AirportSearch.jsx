import React, { useState } from 'react';

function AirportSearch({ airports, onSelect }) {
  const [query, setQuery] = useState('');
  const [filteredAirports, setFilteredAirports] = useState([]);

  function handleInputChange(e) {
    const input = e.target.value;
    setQuery(input);

    if (input.length === 0) {
      setFilteredAirports([]);
      return;
    }

    const filtered = airports.filter(
      (airport) =>
        airport.cityDetail.name.toLowerCase().startsWith(input.toLowerCase()) ||
        airport.code.toLowerCase().startsWith(input.toLowerCase()) ||
        airport.name.toLowerCase().startsWith(input.toLowerCase())
    );
    setFilteredAirports(filtered);
  }

  function handleSelect(airport) {
    setQuery(`${airport.cityDetail.name} - ${airport.name}`);
    onSelect(`${airport.code}`);
    setFilteredAirports([]);
  }

  return (
    <div className="relative w-full max-w-md mx-auto">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="City or airport"
        className="w-full p-2 rounded text-black text-lg outline-none border border-gray-300"
      />
      {filteredAirports.length > 0 && (
        <ul className="absolute w-full bg-white shadow-md rounded mt-1 z-10 max-h-60 overflow-y-auto">
          {filteredAirports.map((airport, index) => (
            <li
              key={index}
              onClick={() => handleSelect(airport)}
              className="p-2 hover:bg-gray-100 cursor-pointer border border-gray-300 rounded m-0.5"
            >
              {airport.cityDetail.name} - {airport.code}
              <div className="text-sm text-gray-500">{airport.name}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AirportSearch;
