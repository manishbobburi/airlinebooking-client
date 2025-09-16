import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { format } from 'date-fns';

import companyLogo from '../../../assets/aa.webp';
import TravlerInfoForm from './TravelerForm';
import useFetch from '../../../hooks/useFetch';
import PriceInfoCard from './PriceInfoCard';
import { timeUtils } from '../../../utils/';
import Button from '../../../components/Button';
import initiateBooking from '../services/initiateBooking';

function ReviewFlight() {
  const { id } = useParams();
  const [flight, setFlight] = useState(null);
  const [traveler, setTraveler] = useState(null);
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);
  const { data, loading, error } = useFetch('http://localhost:3001/flightService/api/v1/flights/' + id);

  useEffect(() => {
    if (data) {
      setFlight(data);
    }
  }, [data]);
  
  
  if (error) {
    return <div>Error Occured</div>;
  }
  
  if (loading || !flight) {
    return <div>Loading...</div>;
  }
  
  const { airplaneDetail, departureAirport, arrivalAirport } = flight;

  const arrivalTime = flight.arrivalTime ?  new Date(flight.arrivalTime) : null;
  const departureTime = flight.departureTime ? new Date(flight.departureTime): null;

  return (
    <div className="flex items-start justify-between border m-5 rounded-2xl border-gray-300">
      <div>
        <div className="m-10 border border-gray-300 p-5 rounded-2xl">
          <div className="flex flex-col">
            <div className="font-semibold text-xl mb-3 truncate">
              <span>{departureAirport?.cityDetail?.name}</span> -{' '}
              <span>{arrivalAirport?.cityDetail?.name}</span>
            </div>
            <div className="flex gap-2 mb-5">
              <div className="px-2 bg-orange-200">
                <p className="font-medium">{departureTime ? format(new Date(departureTime), "EEEE, MMM d") : "N/A"}</p>
              </div>
              <h3 className="text-gray-700">
                Duration: {timeUtils.getDuration(arrivalTime, departureTime)}
              </h3>
            </div>
          </div>

          <div className="flex mb-5">
            <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-xl">
              <img src={companyLogo} alt="" className="max-w-full max-h-full" />
            </div>

            <div className="flex gap-3 items-center justify-center px-2">
              <h3 className="font-bold w-20">American Airlines</h3>
              <h3 className="text-gray-700">{flight.flightNumber}</h3>
              <div className="h-7 border-2 border-gray-400 rounded-2xl px-2">
                <h3 className="font-semibold text-[15px] text-gray-500">
                  {airplaneDetail?.modelNum}
                </h3>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gray-100 p-5 rounded-2xl">
              <div className="flex space-x-1">
                <p className="font-sans font-bold">
                  {timeUtils.getHHMMTime(departureTime)} · {departureAirport?.cityDetail?.name} .
                </p>
                <p className="text-gray-700"> {departureAirport?.name}</p>
              </div>

              <div className="flex items-center h-15">
                <hr className="w-15 border-2 border-green-800 rotate-90 origin-center ml-6" />
              </div>

              <div className="flex space-x-1">
                <p className="font-sans font-bold">
                  {timeUtils.getHHMMTime(arrivalTime)} · {arrivalAirport?.cityDetail?.name} .
                </p>
                <p className="text-gray-700"> {arrivalAirport?.name}</p>
              </div>
            </div>
          </div>
        </div>
        <TravlerInfoForm setTraveler={setTraveler}/>
        <Button
          label="Continue"
          handleChange={async () => {
            const booking = await initiateBooking(data, traveler, auth.user.id, auth.token);
            navigate(`/payments/${booking?.data?.data?.booking.id}/${booking?.data?.data?.booking.totalCost}`);
          }}
          className="bg-gray-500 text-xl text-white px-5 py-3 ml-10 mb-10 hover:bg-gray-400 transition duration-200"
        />
      </div>
      <div className="p-10 w-1/4">
        <PriceInfoCard baseFare={flight.price} />
      </div>
    </div>
  );
}

export default ReviewFlight;
