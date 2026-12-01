import type { NextFunction, Request, Response } from "express";
import { AppError } from "../error/AppError.js";
import { verifyAccessToken } from "../lib/jwt.js";


export function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
): void{
    const authHeader = req.headers.authorization;
    if(!authHeader?.startsWith('Bearer ')){
        next(new AppError(401, "Unauthorized"));
        return;
    }
    const token = authHeader.split(' ')[1]!;
    req.user = verifyAccessToken(token);

    next();
}