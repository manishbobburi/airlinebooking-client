import React from 'react';
import { useNavigate } from 'react-router-dom';
import companyLogo from '../../../assets/aa.webp';
import { timeUtils } from '../../../utils/';

function FlightCard({ flight }) {
  const { airplaneDetail, departureAirport, arrivalAirport } = flight;

  const arrivalTime = new Date(flight.arrivalTime);
  const departureTime = new Date(flight.departureTime);

  const navigate = useNavigate();

  return (
    <div className="flex justify-between px-10 py-15 m-5 rounded-2xl shadow-xl bg-white">
      <div className="flex items-center gap-4 p-1">
        <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-xl">
          <img
            src={companyLogo}
            alt="American Airlines"
            className="max-w-full max-h-full object-contain"
          />
        </div>
        <div className="space-y-1">
          <h3 className="text-[17px] font-semibold">American Airlines</h3>
          <h3 className="text-gray-700">{flight.flightNumber}</h3>
          <h3 className="text-gray-700">
            {airplaneDetail.modelNum.charAt(0).toUpperCase() + airplaneDetail.modelNum.slice(1)}
          </h3>
        </div>
      </div>

      <div className="p-2 text-center">
        <span className="font-sans font-bold text-xl">{timeUtils.getHHMMTime(departureTime)}</span>
        <h3 className="w-32 truncate">{departureAirport.cityDetail.name}</h3>
        <h3 className="">({departureAirport.code})</h3>
      </div>

      <div className="p-2">
        <span>{timeUtils.getDuration(arrivalTime, departureTime)}</span>
        <hr className="border border-green-700" />
      </div>

      <div className="p-2 text-center">
        <span className="font-sans font-bold text-xl">{timeUtils.getHHMMTime(arrivalTime)}</span>
        <h3 className="w-32 truncate">{arrivalAirport.cityDetail.name}</h3>
        <h3 className="">({arrivalAirport.code})</h3>
      </div>

      <div className="p-2">
        <h2 className="font-sans font-bold text-xl">₹ {flight.price}</h2>
        <h3 className="text-gray-500">per adult</h3>
      </div>

      <div className="">
        <button
          onClick={() => navigate(`/reviewDetails/${flight.id}`)}
          className="font-sans text-md px-5 py-2 mt-5 bg-blue-900 text-white rounded"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default FlightCard;
