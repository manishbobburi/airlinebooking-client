import { useState } from 'react';

function TravelerInfoForm({ setTraveler }) {
  const [individual, setIndividual] = useState({
    name: '',
    age: '',
    idType: '',
    idNumber: '',
  });

  const [travelers, setTravelers] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setIndividual((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTraveler = () => {
    if (!individual.name || !individual.age || !individual.idType || !individual.idNumber) return;
    const updatedTravelers = [...travelers, individual];
    setTravelers(updatedTravelers);
    setTraveler(updatedTravelers);
    setIndividual({ name: '', age: '', idType: '', idNumber: '' });
  };

  const handleRemoveTraveler = (index) => {
    const updatedTravelers = travelers.filter((_, i) => i !== index);
    setTravelers(updatedTravelers);
    setTraveler(updatedTravelers);
  };

  return (
    <div className="p-4 m-4 border border-gray-300 bg-gray-100 rounded-xl max-w-md mx-auto">
      <h2 className="font-semibold text-lg mb-3 text-center">Traveler Info</h2>

      <div className="bg-white border rounded-xl p-4 space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={individual.name}
            onChange={handleChange}
            className="flex-1 border rounded-lg px-2 h-9 outline-none text-sm"
            required
          />
          <input
            type="text"
            name="age"
            placeholder="Age"
            value={individual.age}
            onChange={handleChange}
            className="w-16 border rounded-lg px-2 h-9 outline-none text-sm"
            required
          />
        </div>

        <div className="flex gap-2">
          <select
            name="idType"
            value={individual.idType}
            onChange={handleChange}
            className="flex-1 border rounded-lg px-2 h-9 outline-none text-sm"
            required
          >
            <option value="">ID Proof</option>
            <option value="aadhar">AADHAR</option>
            <option value="drivers license">DRIVERS LICENSE</option>
            <option value="passport">PASSPORT</option>
          </select>
          <input
            type="text"
            name="idNumber"
            placeholder="ID Number"
            value={individual.idNumber}
            onChange={handleChange}
            className="flex-1 border rounded-lg px-2 h-9 outline-none text-sm"
            required
          />
        </div>

        <button
          type="button"
          onClick={handleAddTraveler}
          className="bg-blue-500 text-white px-3 py-1.5 rounded-lg hover:bg-blue-600 text-sm w-full"
        >
          Add Traveler
        </button>
      </div>

      {travelers.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold text-sm mb-1">Added Travelers:</h3>
          <ul className="space-y-1">
            {travelers.map((traveler, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-white w-4/5 p-2 rounded-lg border text-sm"
              >
                <span>{traveler.name} - {traveler.age}</span>
                <button
                  onClick={() => handleRemoveTraveler(index)}
                  className="text-red-500 font-semibold hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default TravelerInfoForm;
