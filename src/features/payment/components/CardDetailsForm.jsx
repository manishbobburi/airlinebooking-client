import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Button from '../../../components/Button';
import handlePayment from '../services/handlePayment';

function CardDetailsForm() {
  const [cardDetails, setCardDetails] = useState({
    nameOnCard: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const { bookingId, totalCost } = useParams();
  const auth = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'cardNumber') {
      let formatted = value.replace(/\D/g, '');
      formatted = formatted.slice(0, 16);
      formatted = formatted.replace(/(\d{4})(?=\d)/g, '$1 ');
      setCardDetails((prev) => ({ ...prev, [name]: formatted }));
    } 
    else if (name === 'expiry') {
      let formatted = value.replace(/\D/g, '');
      formatted = formatted.slice(0, 4);
      if (formatted.length >= 3) formatted = formatted.replace(/(\d{2})(\d{1,2})/, '$1 / $2');
      setCardDetails((prev) => ({ ...prev, [name]: formatted }));
    } 
    else {
      setCardDetails((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleValidateCardDetails = async () => {
    if (
      !cardDetails.nameOnCard ||
      !cardDetails.cardNumber ||
      !cardDetails.expiry ||
      !cardDetails.cvv
    ) {
      alert('Please fill all required fields');
      return;
    }

    try {
      const result = await handlePayment(bookingId, totalCost, auth.user.id, auth.token);

      if (result) {
        sessionStorage.setItem('booking', JSON.stringify(result.data.data));
        navigate('/booking');
      }
    } catch (err) {
      console.error('Payment failed:', err.response?.data || err.message);
    }
  };

  return (
    <div className="w-1/4">
      <div className="py-5">
        <span className="text-gray-500 px-5">Credit card details</span>
      </div>
      <div className="px-5 space-y-5">
        <form className="flex flex-col gap-5">
          <input
            type="text"
            name="nameOnCard"
            value={cardDetails.nameOnCard}
            placeholder="Name on card"
            onChange={handleChange}
            className="p-2 border border-gray-300 rounded outline-none"
          />
          <input
            type="text"
            name="cardNumber"
            value={cardDetails.cardNumber}
            placeholder="Card number"
            onChange={handleChange}
            className="p-2 border border-gray-300 rounded outline-none"
          />
          <div className="flex gap-5">
            <input
              type="text"
              name="expiry"
              value={cardDetails.expiry}
              placeholder="Expiry  - MM / YY"
              onChange={handleChange}
              className="p-2 border border-gray-300 rounded w-1/2 outline-none"
            />
            <input
              type="password"
              name="cvv"
              value={cardDetails.cvv}
              placeholder="CVV"
              onChange={handleChange}
              className="p-2 border border-gray-300 rounded w-1/2 outline-none"
            />
          </div>
        </form>
        <Button
          label="Continue"
          isSelected={false}
          handleChange={handleValidateCardDetails}
          className="font-sans text-xl px-5 py-3 rounded-lg bg-blue-700 text-white cursor-pointer hover:bg-blue-600 transition-colors"
        />
      </div>
    </div>
  );
}

export default CardDetailsForm;
