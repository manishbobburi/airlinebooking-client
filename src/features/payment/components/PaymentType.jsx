import React, { useState } from 'react'
import { FaRegCreditCard, FaGoogle, FaApple, FaPaypal } from "react-icons/fa";
import Button from '../../../components/Button'
import { ENUMS } from '../../../utils/'


function PaymentType() {
  const [selected, setSelected] = useState("");

  const paymentIcons = {
    CREDIT_CARD: <FaRegCreditCard />,
    GOOGLE_PAY: <FaGoogle />,
    APPLE_PAY: <FaApple />,
    PAYPAL: <FaPaypal />
  };

  return (
    <div className='flex items-center w-fit  rounded border border-blue-600 mx-5'>
        {
          Object.entries(ENUMS.PAYMENT_METHODS).map(([key, mode]) => (
            <Button key={key}
                    label={
                    <span className='flex items-center gap-1'>{paymentIcons[key]}{mode}</span>
                  }
                    name="payment_method"
                    handleChange={() => setSelected(mode)}
                    isSelected={selected === mode}
                    className='rounded text-blue-600'
                    />
          ))
        }
    </div>
  )
}

export default PaymentType;