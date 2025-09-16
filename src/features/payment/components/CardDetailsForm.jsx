import React, { useState } from 'react';
import { useSearchParams, useParams, useNavigate } from 'react-router-dom';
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
    setCardDetails((prev) => ({ ...prev, [name]: value }));
  }

  const handleValidateCardDetails = async () => {
  if (!cardDetails.nameOnCard || !cardDetails.cardNumber || !cardDetails.expiry || !cardDetails.cvv) {
    console.log("Empty fields");
    return;
  }

  console.log("Proceeding to handlePayment");

  try {
    const result = await handlePayment(bookingId, totalCost, auth.user.id, auth.token);

    if(result) {
      sessionStorage.setItem("booking", JSON.stringify(result.data.data));
      navigate("/booking");
    }

  } catch (err) {
    console.error("Payment failed:", err.response?.data || err.message);
  }
};

  return (
    <div className='w-1/4'>
      <div className='py-5'>
        <span className='text-gray-500 px-5'>Credit card details</span>
      </div>
      <div className='px-5 space-y-5'>
        <form className='flex flex-col gap-5'>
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
          <div className='flex gap-5'>
            <input 
              type="text"
              name="expiry"
              value={cardDetails.expiry}
              placeholder="Expiration date - MM/YY"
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
          <Button label="Confirm and pay" isSelected={false} handleChange={handleValidateCardDetails} className='border border-gray-400 text-gray-500 bg-gray-200 rounded'/>
      </div>
    </div>
  );
}

export default CardDetailsForm;
