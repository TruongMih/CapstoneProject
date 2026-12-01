import { env } from "../config/env.js";
import { AppError } from "../error/AppError.js";
import type { TokenPayLoad } from "../types/user.js";
import jwt, {type SignOptions} from 'jsonwebtoken';

export function signAccessToken(payload: TokenPayLoad):  string{
    const options: SignOptions = {
        expiresIn: env.jwtExpiresIn as SignOptions['expiresIn']
    }
    return jwt.sign(payload, env.jwtSecret, options);
}

export function verifyAccessToken(token: string): TokenPayLoad {
    try {
        return jwt.verify(token, env.jwtSecret) as TokenPayLoad;
    } catch (error) {
        throw new AppError(401, 'invalid or expired token');
    }
}