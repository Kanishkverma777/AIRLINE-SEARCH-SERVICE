const { StatusCodes } = require('http-status-codes');
const { errorResponse } = require('../utils/common'); 
const AppError = require('../utils/errors/app.error');

function validateCreateRequest(req, res, next) {
    if( !req.body.name ){
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the airport',
                    error: new AppError(['name not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if( !req.body.code ){
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the airport',
                    error: new AppError(['code not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }

    if( !req.body.cityId ){
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the airport',
                    error: new AppError(['cityId not found in the incoming request in the correct form'], StatusCodes.BAD_REQUEST)
                });
    }
    
    next();
}

module.exports = {
    validateCreateRequest
}