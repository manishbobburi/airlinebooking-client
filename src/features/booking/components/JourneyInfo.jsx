import React from 'react';

function JourneyInfo({ label, dateTime, airportCode, airportName }) {
  return (
    <div>
      <h3 className="text-sm text-gray-700">{label}</h3>
      <h2 className="text-lg font-semibold">{dateTime}</h2>
      <h3 className="text-md text-gray-700">
        <span className="text-md text-black font-semibold">{airportCode}</span> {airportName}
      </h3>
    </div>
  );
}

export default JourneyInfo;
