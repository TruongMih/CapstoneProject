import { type Request, type Response, type NextFunction } from 'express';
import { logger } from '../lib/logger.js';
import { AppError } from '../error/AppError.js';


export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void{

    if(err instanceof AppError){
        res.status(err.statusCode).json({
            success: false,
            message: err.message
        })
        return;
    }

    logger.error({err}, 'Handler error');
    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
    })
}