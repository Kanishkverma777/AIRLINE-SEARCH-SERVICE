const { error } = require('winston');
const { AirportService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { successResponse , errorResponse } = require ('../utils/common');

/**
 * POST : /airports
 * req-body : { name : 'indira gandhi international airport', code : 'DEL', address : 'new delhi' , cityId : 1, country : 'india' }
 */

async function createAirport(req, res) {

    try{ 

        const airport = await AirportService.createAirport({
            name : req.body.name,
            code : req.body.code,
            address : req.body.address,
            cityId : req.body.cityId,
            country : req.body.country
        });

        return res
                .status(StatusCodes.CREATED)
                .json({ ...successResponse, data: airport });

    } catch(error){ 

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }  
}

/**
 * GET : /airports
 */

async function getAllAirports(req, res) {

    try{ 

        const airports = await AirportService.getAllAirports();
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: airports });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * GET : /airports/:id
 * req-params : { id : 1 }
 */

async function getAirport(req, res) {

    try{ 

        const airport = await AirportService.getAirport(req.params.id);
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: airport });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * DELETE : /airports/:id
 * req-params : { id : 1 }
 */

async function destroyAirport(req, res) {

    try{ 

        const response = await AirportService.destroyAirport(req.params.id);
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: response });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * PATCH : /airports/:id
 * req-params : { id : 1 }
 * req-body : { name : 'Indira Gandhi International Airport', code : 'IGI', address : 'New Delhi', cityId : 1, country : 'india' }
 */

async function updateAirport(req, res) {

    try{ 

        const response = await AirportService.updateAirport( 
            req.params.id , 
            req.body
        );
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: response });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

module.exports = {
    createAirport,
    destroyAirport,
    getAirport,
    getAllAirports,
    updateAirport
}