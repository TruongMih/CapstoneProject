import { AppError } from "../error/AppError.js";

export function validatePasswordLength(password: string){
    if(password.length < 6){
        throw new AppError(400, "Password must be at least 6 characters long");
    }
}