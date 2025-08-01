import React, { useState } from 'react';
import { FromToSelector, DateSelector, SearchButton, TripTypeSelector } from './index';

function FlightSearchBox() {
  const [searchData, setSearchData] = useState({
    from: null,
    to: null,
    departure: null,
  });

  function handleChange(type, data) {
    setSearchData((prev) => ({
      ...prev,
      [type]: data,
    }));
  }

  return (
    <div className="py-40 px-20">
      <div className="bg-[#98A1BC] mx-auto px-10 py-5 rounded-2xl shadow-md space-y-4">
        {/* First Row */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <FromToSelector onChange={handleChange} />
          <DateSelector searchData={searchData} onChange={handleChange} />
          <SearchButton data={searchData} />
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
