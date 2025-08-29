import React from 'react';

function Button({ label, handleChange, name, value, isSelected, className = '' }) {
  return (
    <button
      name={name}
      value={value}
      onClick={handleChange}
      className={`
                px-4 py-2
                ${isSelected ? 'bg-blue-600 text-white' : 'bg-white-200 text-black'}
              ${className} `}
    >
      {label}
    </button>
  );
}

export default Button;
