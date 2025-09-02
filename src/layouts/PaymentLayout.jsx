import React from 'react'
import { CardDetailsForm, PaymentType } from '../features/payment/components'
import ReviewFlight from '../features/booking/components/ReviewFlight';

function PaymentLayout() {
  return (
    <div>
        <div className='flex flex-col'>
            <div className='flex flex-col gap-5 p-5'>
                <h2 className='text-blue-600 font-medium text-[25px]'>Payment method</h2>
                <h4 className='text-gray-500'>Select a payment method below.</h4>
            </div>
            <PaymentType/>
            <CardDetailsForm/>
        </div>
    </div>
  )
}

export default PaymentLayout;