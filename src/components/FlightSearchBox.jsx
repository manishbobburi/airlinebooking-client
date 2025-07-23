import React from 'react';
import { FromToSelector, DateSelector, SearchButton, TripTypeSelector } from './index';

function FlightSearchBox() {
  return (
    <div className="py-40 px-20">
      <div className="bg-[#98A1BC] mx-auto p-6 rounded-2xl shadow-md space-y-4">
        {/* First Row */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          <FromToSelector />
          <DateSelector />
          <SearchButton />
        </div>

        {/* Second Row */}
        <div className="">
          <TripTypeSelector />
        </div>
      </div>
    </div>
  );
}

export default FlightSearchBox;
