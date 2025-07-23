import React, { useState } from 'react';

function TripTypeSelector() {
  const [selectedOption, setSelectedOption] = useState('oneWay');

  const labelCSS = 'font-sans text-xl flex items-center gap-2 cursor-pointer';
  const inputCSS = 'w-6 h-6 accent-blue-900';

  const tripOptions = [
    { label: 'One Way', value: 'oneWay' },
    { label: 'Round Trip', value: 'roundTrip' },
  ];

  const handleChange = (event) => {
    setSelectedOption(event.target.value);
  };

  return (
    <div>
      <div className="flex gap-5">
        {tripOptions.map(({ label, value }) => (
          <label key={value} className={labelCSS}>
            <input
              type="radio"
              name="tripType"
              value={value}
              checked={selectedOption === value}
              onChange={handleChange}
              className={inputCSS}
            />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
}

export default TripTypeSelector;
