import React from 'react'

function FlightCard() {
  return (
    <div className="flex justify-between px-10 py-15 m-5 rounded-2xl shadow-xl bg-green-100">
      <div className="flex">
        <img src="vite.svg" alt="American Airlines" className="px-4 py-2 rounded-2xl" />
        <div className="p-2">
          <h3 className="text-[17px] font-semibold">American Airlines</h3>
          <h3 className="text-gray-500">{flight.flightNumber}</h3>
          <h3 className="text-gray-500">airbusA320</h3>
        </div>
      </div>

      <div className="p-2">
        <span className="font-sans font-bold text-xl">05:25</span>
        <h3 className="text-gray-500">Hyderabad</h3>
        <h3 className="text-gray-500">(HYD)</h3>
      </div>

      <div className="p-2">
        <span>02 h 10 m</span>
        <hr className="border-green-700 outline-none" />
      </div>

      <div className="p-2">
        <span className="font-sans font-bold text-xl">07:35</span>
        <h3 className="text-gray-500">New Delhi</h3>
        <h3 className="text-gray-500">(DEL)</h3>
      </div>

      <div className="p-2">
        <h2 className="font-sans font-bold text-xl">₹ 8,588</h2>
        <h3 className="text-gray-500">per adult</h3>
      </div>

      <div className="">
        <button
          onClick={() => onViewDeatils(flight)}
          className="font-sans text-xl px-5 py-2 mt-5 bg-blue-900 text-white rounded-2xl"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default FlightCard;