const GST = {
    economy: 0.05,
    bussiness: 0.12
}

const airportFee = 600;

function taxesAndCharges(baseFare) {
    return (baseFare * GST.economy) + airportFee;
}

function totalFare(baseFare, noOfSeats = 1) {
    return (baseFare * noOfSeats) + taxesAndCharges(baseFare);
}

export const fareUtils = {
    taxesAndCharges,
    totalFare,
}