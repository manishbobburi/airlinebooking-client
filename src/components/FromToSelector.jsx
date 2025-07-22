import React from 'react';
import { FaArrowRightArrowLeft } from 'react-icons/fa6';

function FromToSelector(props) {
  return (
    <div className="flex items-center gap-5">
      {/* From */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">From</h3>
        <div className="bg-gray-100 rounded-2xl px-5 py-5">
          <p className="font-medium text-xl text-blue-900">
            Hyderabad,<span>HYD</span>
          </p>
          <p className="text-gray-500">Rajiv Gandhi International Airport</p>
        </div>
      </div>

      {/* Icon */}
      <FaArrowRightArrowLeft className="text-3xl mt-5" />

      {/* To */}
      <div className="w-[300px]">
        <h3 className="font-medium text-xl text-blue-900">To</h3>
        <div className="bg-gray-100 rounded-2xl px-5 py-5">
          <p className="font-medium text-xl text-blue-900">
            Delhi,<span>DEL</span>
          </p>
          <p className="text-gray-500">Indira Gandhi International Airport</p>
        </div>
      </div>
    </div>
  );
}

export default FromToSelector;
