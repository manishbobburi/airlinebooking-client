import React from 'react';
import Button from '../../../components/Button';

function CardDetailsForm() {
  return (
    <div className='w-1/2'>
      <div className='py-5'>
        <span className='text-gray-500 px-5'>Credit card details</span>
      </div>
      <div className='px-5 space-y-5'>
        <form className='flex flex-col gap-5'>
          <input 
            type="text" 
            placeholder="Name on card"
            className="p-2 border border-gray-300 rounded outline-none" />
          <input 
            type="text" 
            placeholder="Card number"
            className="p-2 border border-gray-300 rounded outline-none" />
          <div className='flex gap-5'>
            <input 
            type="text" 
            placeholder="Expiration date - MM/YY"
            className="p-2 border border-gray-300 rounded w-1/2 outline-none" />
            <input 
            type="password" 
            placeholder="CVV"
            className="p-2 border border-gray-300 rounded w-1/2 outline-none" />
          </div>
        </form>
          <Button label="Confirm and pay" isSelected={false} className='border border-gray-400 text-gray-500 bg-gray-200 rounded'/>
      </div>
    </div>
  );
}

export default CardDetailsForm;
