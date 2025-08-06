import React, { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, parse } from 'date-fns';
import { IoCalendarOutline } from 'react-icons/io5';
import 'react-day-picker/dist/style.css';

function DateSelector({ searchData, onChange }) {
  const parsedDate = searchData.departure && parse(searchData.departure, 'dd/MM/yyyy', new Date());

  const [showDepartureCalendar, setShowDepartureCalendar] = useState(false);

  const handleSelect = (date) => {
    if (!date) return;
    setShowDepartureCalendar(false);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    onChange('departure', `${day}/${month}/${year}`);
  };

  return (
    <div className="flex items-center gap-5">
      {/* Departure Date */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">Departure</h3>
        <div onClick={() => setShowDepartureCalendar(true)}>
          <div className="bg-gray-100 rounded-2xl px-5 py-5">
            <div className="flex flex-row">
              <p className="text-xl text-gray-900">
                {parsedDate ? format(parsedDate, 'MMMM d, yyyy') : 'Add date'}
              </p>
              <IoCalendarOutline className="mt-1 ml-25 text-2xl" />
            </div>
            <p className="text-gray-500">{parsedDate ? format(parsedDate, 'eeee') : '-'}</p>
          </div>
        </div>
        {showDepartureCalendar && (
          <div
            className="absolute z-10 mt-2 bg-white shadow-lg rounded-xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <DayPicker
              mode="single"
              selected={parsedDate}
              onSelect={handleSelect}
              disabled={{ before: new Date() }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default DateSelector;
