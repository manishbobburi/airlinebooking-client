import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { useFetch } from '../../../hooks';
import BookingCard from './BookingCard';

function BookingsList() {
    const [bookings, setBookings] = useState(null);
    const userId = useSelector((state) => state.auth.user.id);
    const { data, error, loading } = useFetch('http://localhost:3001/bookingService/api/v1/bookings/mybookings/'+userId);

  useEffect(() => {
    if (data) {
      setBookings(data.data);
    }
  }, [data]);

  if (error) {
    return <div>Error</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!bookings) {
    return null;
  }

  if(bookings.length === 0) {
    return <div>No bookings found</div>
  }

  return (
    <div>
      <div className="bg-gray-200">
        {bookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>
    </div>
  );
}

export default BookingsList;
