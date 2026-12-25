const express = require('express');
const router = express.Router();
const { FlightController } = require('../../controllers');
const { FlightMiddleware } = require('../../middleware')

/**
 * api : /api/v1/flights
 * method : POST
 * access : PUBLIC
 * description : create a new flight
 */

router.post('/',FlightMiddleware.validateCreateRequest, FlightController.createFlight);

/**
 * api : /api/v1/flights?trips=DEL-BLR
 * method : GET
 * access : PUBLIC
 * description : get all flights
 * query-params : { trips : 'DEL-BLR', price : '1000-5000', travellers : 200, tripDate : '2023-06-01' , sort : 'price_asc' }
 */

router.get('/', FlightController.getAllFlights);

/**
 * api : /api/v1/flights/:id
 * method : GET
 * access : PUBLIC
 * description : get a flight by id
 */  

router.get('/:id', FlightController.getFlight);

/**
 * api : /api/v1/flights/:id/seats
 * method : GET
 * access : PUBLIC
 * description : get all seats for a flight by id
 */

router.get('/:id/seats', FlightController.getFlightSeats);

/**
 * api : /api/v1/flights/:id/seats
 * method : PATCH
 * access : PUBLIC
 * description : update the remaining seats of a flight by id
 */

router.patch('/:id/seats', FlightMiddleware.validateUpdateSeatsRequest, FlightController.updateSeats);




module.exports = router;