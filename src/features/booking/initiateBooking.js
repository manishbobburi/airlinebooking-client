import axios from "axios";

async function initiateBooking(flightData, travellers, userId) {
    if(!flightData || !travellers) {
        return;
    }

    const initiatedBooking = await axios.post(`http://localhost:4000/api/v1/bookings/`, {
        flightId: flightData.id,
        userId: userId,
        noOfSeats: travellers.length,
        travellers: travellers,
    });
    
    return initiatedBooking;
}

export default initiateBooking;