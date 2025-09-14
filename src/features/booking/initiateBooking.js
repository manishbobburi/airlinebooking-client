import axios from "axios";

async function initiateBooking(flightData, travellers, userId, token) {
    if(!flightData || !travellers) {
        return;
    }

    const initiatedBooking = await axios.post(`http://localhost:3001/bookingService/api/v1/bookings/`, {
        flightId: flightData.id,
        userId: userId,
        noOfSeats: travellers.length,
        travellers: travellers,
    },
    {
    headers: {
        "Content-Type": "application/json",
        'x-access-token': token,
        },
    });
    
    return initiatedBooking;
}

export default initiateBooking;