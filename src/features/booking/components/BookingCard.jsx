import React from 'react';
import { Plane } from 'lucide-react';

import companyLogo from '../../../assets/aa.webp';
import JourneyInfo from './JourneyInfo';
import { timeUtils } from '../../../utils';

function BookingCard({ booking }) {

  const { passengers } = booking;

  return (
    <div className='m-5'>
      <div className="rounded-2xl bg-white">
          <div className="flex items-center justify-between px-5 py-2">
              <h2 className="text-[25px] font-medium"><span>{booking.departureCity}</span> - <span>{booking.arrivalCity}</span></h2>
            <button className="text-[17px] text-blue-600 font-semibold bg-blue-100 px-3 py-2 rounded-xl">
              View & Manage Booking
            </button>
          </div>
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-200 relative top-5 -left-5">
          <Plane className="w-6 h-6 text-gray-700" />
        </div>
        <hr className="w-full border-t-2 text-gray-400 border-dashed" />
        <div className="flex items-center justify-between p-5">
          <JourneyInfo
            label="DEPARTURE"
            dateTime={timeUtils.formatDate(booking.departureDate)}
            airportCode={booking.departureAirportCode}
            airportName={booking.departureAirport}
          />

          <JourneyInfo
            label="ARRIVAL"
            dateTime={timeUtils.formatDate(booking.arrivalDate)}
            airportCode={booking.arrivalAirportCode}
            airportName={booking.arrivalAirport}
          />

          <div className="flex">
            <div className="flex flex-col justify-center items-end mr-10">
              <h2 className="text-blue-600 font-semibold">American Airlines</h2>
              <h3 className="text-gray-700">{passengers.length > 1 ? passengers[0].name + ` +${passengers.length-1}` : passengers[0].name}</h3>
            </div>
            <div>
              <div className="w-16 h-16 flex items-center justify-center bg-white rounded-xl">
                <img
                  src={companyLogo}
                  alt="American Airlines"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingCard;
