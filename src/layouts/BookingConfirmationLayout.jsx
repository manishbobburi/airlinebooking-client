import React from 'react'
import ConfirmationSummary from '../features/booking/components/ConfirmationSummary';
import ConfirmationAlert from '../features/booking/components/ConfirmationAlert';
import PriceInfoCard from '../features/booking/components/PriceInfoCard';

function BookingConfirmationLayout() {
  return (
    <div>
        <div className='flex flex-col gap-10 pl-10 w-1/2'>
          <ConfirmationAlert />
          <ConfirmationSummary />
          <div className='w-2/3'>
            <PriceInfoCard baseFare={123}/>
          </div>
        </div>
    </div>
  )
}

export default BookingConfirmationLayout;