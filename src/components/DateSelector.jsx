import { useState, useRef, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, parse } from 'date-fns';
import { IoCalendarOutline } from 'react-icons/io5';
import 'react-day-picker/dist/style.css';

function DateSelector({ searchData, onChange }) {
  const parsedDate = searchData.departure && parse(searchData.departure, 'dd/MM/yyyy', new Date());
  const [showDepartureCalendar, setShowDepartureCalendar] = useState(false);
  const calendarRef = useRef(null);

  const handleSelect = (date) => {
    if (!date) return;

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    onChange('departure', `${day}/${month}/${year}`);
    setShowDepartureCalendar(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowDepartureCalendar(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      className="sm:min-w-5xs lg:min-w-3xs rounded-lg flex items-center border border-gray-300 shadow cursor-pointer"
      onClick={() => setShowDepartureCalendar(true)}
    >
      
      <IoCalendarOutline className="text-xl text-gray-500 m-2 mr-3" />
      <p className={`p-3 text-lg ${parsedDate ? 'text-black' : 'text-gray-500'}`}>{parsedDate ? format(parsedDate, 'MMM d yyyy') : 'Departure'}</p>

      {showDepartureCalendar && (
        <div
          ref={calendarRef}
          className="absolute z-10 shadow-xl rounded-xl p-2 bg-white"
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
  );
}

export default DateSelector;
