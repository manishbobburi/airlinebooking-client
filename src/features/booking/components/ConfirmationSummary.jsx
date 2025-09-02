import React from 'react'

function ConfirmationSummary({userName, confirmationNumber, tripDetails}) {
  return (
    <div>
        <div className='flex flex-col gap-5'>
            <div>
                <h2 className='text-blue-600 text-[25px] font-medium'>Bon voyage, {userName || "Manish"}!</h2>
            </div>
            <div>
                <h3 className='text-gray-600'>Confirmation number: {confirmationNumber || "#123-456-789"}</h3>
            </div>
            <div>
                <h3 className='text-gray-500'>
                    Thank you for booking your travel with us. Below is a summary of your trip to {} in {}, {}. We've sent a copy of your booking confirmation to your email address. Find booking in <span className='text-blue-600 underline underline-offset-4 cursor-pointer'>My Trips</span>.
                </h3>
            </div>
        </div>
    </div>
  )
}

export default ConfirmationSummary