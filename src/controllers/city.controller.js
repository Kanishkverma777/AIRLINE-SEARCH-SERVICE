const { error } = require('winston');
const { CityService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { successResponse , errorResponse } = require ('../utils/common');

/**
 * POST : /cities  
 * req-body : { name : 'delhi', state : 'delhi', country : 'india' }
 */

async function createCity(req, res) {

    try{ 

        const city = await CityService.createCity({
            name : req.body.name,
            state : req.body.state,
            country : req.body.country
        });
        return res
                .status(StatusCodes.CREATED)
                .json({ ...successResponse, data: city });

    } catch(error){ 

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }  
}

/**
 * GET : /cities
 */

async function getAllCities(req, res) {

    try{ 

        const cities = await CityService.getAllCities();
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: cities });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * GET : /cities/:id
 * req-params : { id : 1 }
 */

async function getCity(req, res) {

    try{ 

        const city = await CityService.getCity(req.params.id);
        return res
                .status(StatusCodes.OK)
                .json({ ...successResponse, data: city });

    }catch(error){
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }
}

/**
 * DELETE : /cities/:id
 * req-params : { id : 1 }
 */

async function destroyCity(req, res) {

    try{ 

        const response = await CityService.destroyCity(req.params.id);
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
 * PATCH : /cities/:id
 * req-params : { id : 1 }
 * req-body : { name : 'delhi', state : 'delhi', country : 'india' }
 */

async function updateCity(req, res) {

    try{ 

        const response = await CityService.updateCity( 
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
    createCity,
    destroyCity,
    getCity,
    getAllCities,
    updateCity
}