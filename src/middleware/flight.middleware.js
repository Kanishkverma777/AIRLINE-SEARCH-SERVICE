const { StatusCodes } = require('http-status-codes');
const { errorResponse } = require('../utils/common');
const AppError = require('../utils/errors/app.error');

function validateCreateRequest(req, res, next) {
    if (!req.body.flightNumber) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the flight',
                    error: new AppError(['flightNumber not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if (!req.body.airplaneId) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the flight',
                    error: new AppError(['airplaneId not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if (!req.body.departureAirportId) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the flight',
                    error: new AppError(['departureAirportId not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if (!req.body.arrivalAirportId) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the flight',
                    error: new AppError(['arrivalAirportId not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if (!req.body.departureTime) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the flight',
                    error: new AppError(['departureTime not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if (!req.body.arrivalTime) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the flight',
                    error: new AppError(['arrivalTime not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if (!req.body.price) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the flight',
                    error: new AppError(['price not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if (!req.body.totalSeats) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the flight',
                    error: new AppError(['totalSeats not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    next();
}

function validateUpdateSeatsRequest(req, res, next) {

    const rawSeats = req.body?.seats;
    const seats = Number(rawSeats);

    if (
        rawSeats === undefined ||
        rawSeats === null ||
        rawSeats === '' ||
        typeof rawSeats === 'boolean' ||
        !Number.isInteger(seats) ||
        seats <= 0
    ) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while updating the flight',
                    error: new AppError(['seats must be a positive integer'], StatusCodes.BAD_REQUEST)
                });
    }

    const decrease = req.body?.decrease;
    const validDecreaseValues = [true, false, 1, 0, '1', '0', 'true', 'false'];
    const normalizedDecrease = typeof decrease === 'string' ? decrease.toLowerCase() : decrease;

    if (decrease !== undefined && !validDecreaseValues.includes(normalizedDecrease)) {
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while updating the flight',
                    error: new AppError(['decrease must be a boolean'], StatusCodes.BAD_REQUEST)
                });
    }

    next();

}

module.exports = {
    validateCreateRequest,
    validateUpdateSeatsRequest
}