import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetch } from '../../../hooks';

function ConfirmationSummary({ bookingId, flightId }) {
  const { loading, error, data } = useFetch(
    'http://localhost:3001/flightService/api/v1/flights/' + flightId
  );

  const [tripData, setTripData] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (data) {
      setTripData(data);
    }
  }, [data]);

  if (error) return <div>Error Occurred</div>;

  if (loading || !tripData) {
    return <div>Loading...</div>;
  }

  const { arrivalAirport } = tripData;

  return (
    <div>
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-blue-600 text-[25px] font-medium">Bon voyage!</h2>
        </div>
        <div>
          <h3 className="text-gray-600">Confirmation number: {bookingId || '#...'}</h3>
        </div>
        <div>
          <h3 className="text-gray-500">
            Thank you for booking your travel with us. Below is a summary of your trip to{' '}
            <span className="text-black text-md">
              {arrivalAirport.name}, {arrivalAirport.cityDetail?.name}
            </span>
            . We've sent a copy of your booking confirmation to your email address. Find booking in{' '}
            <button
              className="text-blue-600 underline underline-offset-4 cursor-pointer"
              onClick={() => navigate('/mybookings')}
            >
              My Trips
            </button>
            .
          </h3>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationSummary;
