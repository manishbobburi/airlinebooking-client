import { useState } from 'react';
import { FromToSelector, DateSelector, SearchButton } from './index';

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
    <div className="sm:px-8 md:px-16 flex justify-center">
        <div className="w-full max-w-5xl px-4 py-5 md:px-10 md:py-6 grid grid-cols-1 gap-2 lg:flex lg:gap-6">
          <FromToSelector onChange={handleChange} />
          <DateSelector searchData={searchData} onChange={handleChange} />
          <SearchButton data={searchData} />
        </div>
    </div>
  );
}

export default FlightSearchBox;
