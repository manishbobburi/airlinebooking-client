import React from 'react'
import { IoAddCircleOutline } from "react-icons/io5";

function PriceInfoCard() {
  return (
    <div className='bg-gray-500 p-5 rounded-2xl'>
        <div className='p-4 bg-white rounded-2xl space-y-5'>
            <h2 className='text-[25px] font-sans font-semibold'>Fare Summary</h2>
            <div className='space-y-5'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-2'>
                        <IoAddCircleOutline className='text-xl'/>
                        <h2 className='text-lg font-semibold'>Base Fare</h2>
                    </div>
                    <h3 className='text-lg text-gray-500 font-medium'>₹ 3,997</h3>
                </div>
                <hr className='text-gray-300'/>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-2'>
                        <IoAddCircleOutline className='text-xl'/>
                        <h2 className='text-lg font-semibold'>Taxes and Surcharges</h2>
                    </div>
                    <h3 className='text-lg text-gray-500 font-medium'>₹ 1,492</h3>
                </div>
                <hr className='border'/>
                <div className='flex items-center justify-between text-xl font-sans font-semibold'>
                    <h2>Total Amount</h2>
                    <h3>₹ 5,489</h3>
                </div>
            </div>
        </div>
    </div>
  )
}

export default PriceInfoCard