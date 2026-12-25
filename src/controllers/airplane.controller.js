const { error } = require('winston');
const { AirplaneService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { successResponse , errorResponse } = require ('../utils/common');

/**
 * POST : /airplanes  
 * req-body : { model_no : 'airbus a320', capacity : 180 }
 */

async function createAirplane(req, res) {

    try{

        const airplane = await AirplaneService.createAirplane({
            model_no : req.body.model_no,
            capacity : req.body.capacity
        });
        return res
                .status(StatusCodes.CREATED)
                .json({ ...successResponse, data: airplane });

    } catch(error){ 

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }  
}

/**
 * GET : /airplanes
 */

async function getAllAirplanes(req, res) {

    try{ 

        const airplanes = await AirplaneService.getAllAirplanes();
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: airplanes });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * GET : /airplanes/:id
 * req-params : { id : 1 }
 */

async function getAirplane(req, res) {

    try{ 

        const airplanes = await AirplaneService.getAirplane(req.params.id);
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: airplanes });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * DELETE : /airplanes/:id
 * req-params : { id : 1 }
 */

async function destroyAirplane(req, res) {

    try{ 

        const response = await AirplaneService.destroyAirplane(req.params.id);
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
 * PATCH : /airplanes/:id
 * req-params : { id : 1 }
 * req-body : { model_no : 'airbus a320', capacity : 180 }
 */

async function updateAirplane(req, res) {

    try{ 

        const response = await AirplaneService.updateAirplane( 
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
    createAirplane,
    getAllAirplanes,
    getAirplane,
    updateAirplane,
    destroyAirplane
}