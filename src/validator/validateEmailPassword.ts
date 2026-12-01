import { AppError } from "../error/AppError.js";

export function validateEmailPassword(
    email: string,
    password: string
){
    if (!email || !password) {
        throw new AppError(400, "Email and password are required");
    }
}