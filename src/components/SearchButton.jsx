import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoSearch } from 'react-icons/io5';

function SearchButton({ data }) {
  const navigate = useNavigate();
  return (
    <div>
      <button
        onClick={() =>
          navigate(`/search?itinerary=${data.from}-${data.to}&departure=${data.departure}`)
        }
        className="font-sans text-xl flex items-center gap-2 px-5 py-5 mt-5 bg-blue-900 text-white rounded-2xl"
      >
        <IoSearch size={25} />
        Search Flight
      </button>
    </div>
  );
}

export default SearchButton;
