import React from 'react';
import { IoSearch } from 'react-icons/io5';

function SearchButton() {
  return (
    <div>
      <button
        onClick={() => console.log('hello')}
        className="font-sans text-xl flex items-center gap-2 px-5 py-5 mt-5 bg-blue-900 text-white rounded-2xl"
      >
        <IoSearch size={25} />
        Search Flight
      </button>
    </div>
  );
}

export default SearchButton;
