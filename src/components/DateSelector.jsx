import React, { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { IoCalendarOutline } from 'react-icons/io5';
import 'react-day-picker/dist/style.css';

function DateSelector(props) {
  const [departureDate, setDepartureDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);
  const [showDepartureCalendar, setShowDepartureCalendar] = useState(false);
  const [showReturnCalendar, setShowReturnCalendar] = useState(false);

  return (
    <div className="flex items-center gap-5">
      {/* Departure Date */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">Departure</h3>
        <div onClick={() => setShowDepartureCalendar(true)}>
          <div className="bg-gray-100 rounded-2xl px-5 py-5">
            <div className="flex flex-row">
              <p className="text-xl text-gray-900">
                {departureDate ? format(departureDate, 'MMMM d, yyyy') : 'Add date'}
              </p>
              <IoCalendarOutline className="mt-1 ml-25 text-2xl" />
            </div>
            <p className="text-gray-500">{departureDate ? format(departureDate, 'eeee') : '-'}</p>
          </div>
        </div>
        {showDepartureCalendar && (
          <div
            className="absolute z-10 mt-2 bg-white shadow-lg rounded-xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <DayPicker
              mode="single"
              selected={departureDate}
              onSelect={(date) => {
                setDepartureDate(date);
                setShowDepartureCalendar(false);
              }}
              disabled={{ before: new Date() }}
            />
          </div>
        )}
      </div>

      {/* Return Date */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">Return</h3>
        <div onClick={() => setShowReturnCalendar(true)}>
          <div className="bg-gray-100 rounded-2xl px-5 py-5">
            <div className="flex flex-row">
              <p className="text-xl text-gray-900">
                {returnDate ? format(returnDate, 'MMMM d, yyyy') : 'Add date'}
              </p>
              <IoCalendarOutline className="mt-1 ml-25 text-2xl" />
            </div>
            <p className="text-gray-500">{returnDate ? format(returnDate, 'eeee') : '-'}</p>
          </div>
        </div>
        {showReturnCalendar && (
          <div
            className="absolute z-10 mt-2 bg-white shadow-lg rounded-xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <DayPicker
              mode="single"
              selected={returnDate}
              onSelect={(date) => {
                setReturnDate(date);
                setShowReturnCalendar(false);
              }}
              disabled={{ before: new Date() }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default DateSelector;
