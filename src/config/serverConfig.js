import dotenv from 'dotenv';

dotenv.config();

const  serverConfig = {
    FLIGHT_SERVICE: process.env.FLIGHT_SERVICE,
    BOOKING_SERVICE: process.env.BOOKING_SERVICE,
    API_GATEWAY: process.env.API_GATEWAY,
}

export default serverConfig;