import axios from "axios";

async function handlePayment(bookingId, totalCost, userId, token) {
    console.log("inside handlePayment");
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
            },
        });
        return payment;
    }
    catch(error) {
        console.log(error);
    }
}

export default handlePayment;