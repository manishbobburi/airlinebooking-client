import axios from "axios";

async function initiateBooking(flightData, travellers, userId, token) {
    if(!flightData || !travellers) {
        return;
    }

   const {
        id: flightId,
        departureTime: departureDate,
        arrivalTime: arrivalDate,
        departureAirport: {
            name: departureAirport = 'Unknown Airport',
            code: departureAirportCode = 'N/A',
            cityDetail: { name: departureCity = 'Unknown City' } = {}
        } = {},
        arrivalAirport: {
            name: arrivalAirport = 'Unknown Airport',
            code: arrivalAirportCode = 'N/A',
            cityDetail: { name: arrivalCity = 'Unknown City' } = {}
        } = {}
    } = flightData || {};


    const initiatedBooking = await axios.post(`http://localhost:3001/bookingService/api/v1/bookings/`, {
        flightId,
        userId,
        noOfSeats: travellers.length,
        travellers,
        departureCity,
        arrivalCity,
        departureAirport,
        arrivalAirport,
        departureAirportCode,
        arrivalAirportCode,
        departureDate,
        arrivalDate,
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