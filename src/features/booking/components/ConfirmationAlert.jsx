import React from 'react'

function ConfirmationAlert({confirmationNumber}) {
  return (
    <div>
        <div className='p-4 border border-gray-400 rounded m-1 text-center w-fit'>
            <h3 className='text-amber-900'>Your flight has been booked successfully! Your confirmation number is {confirmationNumber}</h3>
        </div>
    </div>
  )
}

export default ConfirmationAlert