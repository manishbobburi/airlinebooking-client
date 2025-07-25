import React from 'react';
import companyLogo from '../../../assets/aa.webp';

function ReviewFlight() {
  return (
    <div className="border">
      <div className="m-10 border border-gray-300 p-5 rounded-2xl">
        <div className="flex flex-col">
          <div className="font-semibold text-xl w-100 mb-3 truncate">
            <span>Hyderabad</span> - <span>New Delhi</span>
          </div>
          <div className="flex gap-2 mb-5">
            <div className="w-30 px-2 bg-orange-200">
              <p className="font-medium">Friday, Jul 25</p>
            </div>
            <h3 className="text-gray-700">Duration: 2h 30m</h3>
          </div>
        </div>

        <div className="flex mb-5">
          <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-xl">
            <img src={companyLogo} alt="" className="max-w-full max-h-full" />
          </div>

          <div className="flex gap-3 items-center justify-center px-2">
            <h3 className="font-bold w-20">American Airlines</h3>
            <h3 className="text-gray-700">6E 6076</h3>
            <div className="h-7 border-2 border-gray-400 rounded-2xl px-2">
              <h3 className="font-semibold text-[15px] text-gray-500">Airbus A321</h3>
            </div>
          </div>
        </div>

        <div>
          <div className='bg-gray-100 p-5 rounded-2xl'>
            <div className="flex space-x-1">
              <p className="font-sans font-bold">23:30 · Hyderabad .</p>
              <p className="text-gray-700"> Rajiv Gandhi International Airport</p>
            </div>

            <div className="flex items-center h-15">
              <hr className="w-15 border-2 border-green-800 rotate-90 origin-center ml-6" />
            </div>

            <div className="flex space-x-1">
              <p className="font-sans font-bold">02:00 · New Delhi .</p>
              <p className="text-gray-700"> Indira Gandhi International Airport, Terminal T1</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewFlight;
