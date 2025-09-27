import axios from "axios";
import { v4 as uuid4 } from "uuid";

async function handlePayment(bookingId, totalCost, userId, token) {

    const stroageKey = `payment-key-${bookingId}`;

    let idempotencyKey = localStorage.getItem(stroageKey);

    if(!idempotencyKey) {
        idempotencyKey = uuid4();
        localStorage.setItem(stroageKey, idempotencyKey);
    }

    try {
        const payment = await axios.post(`http://localhost:3001/bookingService/api/v1/bookings/payments`, {
        bookingId: bookingId,
        userId: userId,
        totalCost: totalCost,
        },
        {
            headers: {
            "Content-Type": "application/json",
            'x-access-token': token,
            'x-idempotency-key': idempotencyKey,
            },
        });

        localStorage.removeItem(stroageKey);

        return payment;
    }
    catch(error) {
        console.log(error);
    }
}

export default handlePayment;