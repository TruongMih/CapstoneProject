import type { NextFunction, Request, Response } from "express";
import { AppError } from "../error/AppError.js";

export function requireAdmin(
    req: Request,
    res: Response,
    next: NextFunction
): void{
    if(req.user?.role !== 'admin'){
        next(new AppError(403, "Forbidden: Admins only"));
        return;
    }
    next();
}