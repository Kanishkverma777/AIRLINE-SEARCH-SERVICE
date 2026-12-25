const { error } = require('winston');
const { FlightService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { successResponse , errorResponse } = require ('../utils/common');

/**
 * POST : /flights
 * req-body : { flightNumber : 'AI-202', airplaneId : 1, departureAirportId : 1, arrivalAirportId : 2, departureTime : '2023-06-01T10:00:00Z', arrivalTime : '2023-06-01T14:00:00Z', price : 5000, boardingGate : 'A1', totalSeats : 150 }
 */

async function createFlight(req, res) {

    try{ 

        const flight = await FlightService.createFlight({
            flightNumber : req.body.flightNumber,
            airplaneId : req.body.airplaneId,
            departureAirportId : req.body.departureAirportId,
            arrivalAirportId : req.body.arrivalAirportId,
            departureTime : req.body.departureTime,
            arrivalTime : req.body.arrivalTime,
            price : req.body.price,
            boardingGate : req.body.boardingGate,
            totalSeats : req.body.totalSeats
        });

        return res
                .status(StatusCodes.CREATED)
                .json({ ...successResponse, data: flight });

    } catch(error){ 

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }  
}

/**
 * GET : /flights
 * query-params : { trips : 'DEL-BLR' }
 * query-params : { trips : 'DEL-BLR', price : '1000-5000', travellers : 200 , tripDate : '2023-06-01' ,sort : 'price_asc' }
 */

async function getAllFlights(req, res) {

    try{ 

        const flights = await FlightService.getAllFlights(req.query);
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: flights });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * GET : /flights/:id
 * req-params : { id : 1 }
 */

async function getFlight(req, res) {

    try{ 

        const flight = await FlightService.getFlight(req.params.id);
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: flight });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * PATCH : /flights/:id
 * req-params : { id : 1 }
 * req-body : { seats : 2, decrease : true }
 */

async function updateSeats( req ,res ){

    try{

        const response = await FlightService.updateSeats({
            flightId : req.params.id,
            seats : req.body.seats,
            decrease : req.body.decrease
        });
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: response });

    }catch(error){

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    
    };

}

/**
 * GET : /flights/:id/seats
 * req-params : { id : 1 }
 */

async function getFlightSeats(req, res) {

    try{ 

        const seats = await FlightService.getFlightSeats(req.params.id);
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: seats });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

module.exports = {
    createFlight,
    getAllFlights,
    getFlight,
    updateSeats,
    getFlightSeats
}