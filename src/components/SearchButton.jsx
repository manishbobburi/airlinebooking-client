import { useNavigate } from 'react-router-dom';

function SearchButton({ data }) {
  const navigate = useNavigate();

  const handleClick = () => {
  const fromTo = `${data.from}-${data.to}`;
  const departure = data.departure;

  navigate(
    `/search?itinerary=${encodeURIComponent(fromTo)}&departure=${encodeURIComponent(departure)}`
  );
};
  return (
    <div>
      <button
        onClick={handleClick}
        className="font-sans text-xl px-5 py-3 rounded-lg bg-blue-700 text-white cursor-pointer hover:bg-blue-600 transition-colors"
      >
        Search
      </button>
    </div>
  );
}

export default SearchButton;
