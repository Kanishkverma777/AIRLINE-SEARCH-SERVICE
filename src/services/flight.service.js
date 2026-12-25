const { FlightRepository, SeatRepository } = require('../repositories');
const AppError = require('../utils/errors/app.error');
const flightRepository = new FlightRepository();
const seatRepository = new SeatRepository();
const { StatusCodes } = require('http-status-codes');
const { compareTime } = require('../utils/helpers/dateTime.helper');
const { Op } = require('sequelize');



// To create a new flight object in the database

async function createFlight(data) {

    // Validate departure and arrival time
    if (!compareTime(data.departureTime, data.arrivalTime)) {
        throw new AppError(
            'Arrival time must be after departure time',
            StatusCodes.BAD_REQUEST
        );
    }

    try {

        // Create flight only after validation
        const flight = await flightRepository.create(data);
        return flight;

    } catch (error) {

        if (error.name == 'SequelizeValidationError' || error.name == 'SequelizeUniqueConstraintError' || error.name == 'SequelizeForeignKeyConstraintError') {

            const explanation = Array.isArray(error.errors)
                ? error.errors.map((err) => err.message)
                : [`Invalid reference: ${Array.isArray(error.fields) ? error.fields.join(', ') : 'foreign key constraint failed'}`];

            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }

        throw new AppError('Cannnot create a new flight object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}


// To get all flights object from the database

async function getAllFlights(query) {

    let customFilter = {};
    let sortFilter = [];
    let endingTripDate = ' 23:59:59';

    // trips => DEL-BLR

    if (query.trips) {
        const [departureAirportId, arrivalAirportId] = query.trips.split('-');
        customFilter.departureAirportId = departureAirportId;
        customFilter.arrivalAirportId = arrivalAirportId;
    }

    // price => 1000-5000

    if (query.price) {
        const [minPrice, maxPrice] = query.price.split('-');
        customFilter.price = {
            [Op.between]: [minPrice, (maxPrice == undefined ? 100000 : maxPrice)],
        };
    }

    // travellers => 100

    if (query.travellers) {
        customFilter.totalSeats = {
            [Op.gte]: query.travellers,
        };
    }

    // date => 2026-12-05

    if (query.tripDate) {
        customFilter.departureTime = {
            [Op.between]: [query.tripDate, query.tripDate + endingTripDate]
        };
    }

    // sort => price_asc or price_desc

    if (query.sort) {
        const params = query.sort.split(',');
        const sortFilters = params.map((param) => param.split('_'));
        sortFilter = sortFilters;
    }

    try {

        const flights = await flightRepository.getAllFlights(customFilter, sortFilter);
        return flights;

    } catch (error) {
        throw new AppError('Cannnot fetch all flights', StatusCodes.INTERNAL_SERVER_ERROR);
    }

}

// To get a single flight object from the database

async function getFlight(id) {

    try {

        const flight = await flightRepository.get(id);
        return flight;

    } catch (error) {
        if (error.statusCode == StatusCodes.NOT_FOUND) {
            throw new AppError('The flight you requested is not available', error.statusCode);
        }
        throw new AppError('Cannnot fetch all flights', StatusCodes.INTERNAL_SERVER_ERROR);
    }

}

// To update the remaining seats of a flight object in the database

async function updateSeats(data) {

    try {

        const response = await flightRepository.updateRemaingSeats(data.flightId, data.seats, data.decrease);
        return response;

    } catch (error) {

        if (error instanceof AppError) {
            throw error;
        }
        console.log(error);
        throw new AppError('Cannot update the remaining seats', StatusCodes.INTERNAL_SERVER_ERROR);
    }

}

// To get seats for a specific flight based on its airplane

async function getFlightSeats(flightId) {

    try {

        const flight = await flightRepository.get(flightId);
        const seats = await seatRepository.getSeatsByAirplaneId(flight.airplaneId);
        return {
            flightId: flight.id,
            airplaneId: flight.airplaneId,
            seats
        };

    } catch (error) {
        if (error.statusCode == StatusCodes.NOT_FOUND) {
            throw new AppError('The flight you requested is not available', StatusCodes.NOT_FOUND);
        }
        throw new AppError('Cannot fetch seats for the flight', StatusCodes.INTERNAL_SERVER_ERROR);
    }

}

module.exports = {
    createFlight,
    getAllFlights,
    getFlight,
    updateSeats,
    getFlightSeats
}