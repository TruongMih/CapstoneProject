import { AppError } from "../error/AppError.js";
import { signAccessToken } from "../lib/jwt.js";
import { createUser, findUserByEmail, findUserByEmailWithPassword } from "../repositories/user.repo.js";
import { validateEmailPassword } from "../validator/validateEmailPassword.js";
import { validatePasswordLength } from "../validator/validatePasswordLength.js";
import bcrypt from "bcrypt";


export async function registerUser(
    email: string,
    password: string
): Promise<void>{
    validateEmailPassword(email, password);
    validatePasswordLength(password);

    const normailizeEmail = email.toLowerCase().trim();
    const existingUser = await findUserByEmail(normailizeEmail);

    if(existingUser){
        throw new AppError(409, "User with this email already exists");
    }

    const passwordhash = await bcrypt.hash(password, 10);
    await createUser(normailizeEmail, passwordhash);
}

export async function loginUser(
    email:string,
    password:string
): Promise<{accessToken: string}>{
    validateEmailPassword(email, password);
    const normailizeEmail = email.toLowerCase().trim();
    const user = await findUserByEmailWithPassword(normailizeEmail);
    
    if(!user?.password_hash){
        throw new AppError(401, "Invalid email or password");
    }
    const idPasswordValid = await bcrypt.compare(password, user.password_hash);
    if(!idPasswordValid){
        throw new AppError(401, "Invalid email or password");
    }

    const accessToken = signAccessToken({
        userID: user.id,
        email: user.email,
        role: user.role
    })
    return {accessToken};
}