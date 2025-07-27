import React from 'react'

function Button({label, handleChange, name, value, isSelected, className = ''}) {
  return (
    <button
        name={name}
        value={value}
        onClick={handleChange}
        className={`
                px-4 py-2 rounded-xl
                ${isSelected ? 'bg-blue-500 text-white' : 'bg-gray-200 text-black'}
                ${className}`
        }
    >
        {label}
    </button>
  )
}

export default Button;