import dotenv from 'dotenv'

dotenv.config();

function checkEnvVariable(key: string): string{
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is not set`);
    }
    return value;
}

export const env = {
    PORT: Number(process.env.PORT ??  5000),
    isProduction: (process.env.NODE_ENV ?? 'development') === 'production',
    nodeEnv: process.env.NODE_ENV ?? 'development',
    logLevel: process.env.LOG_LEVEL ?? 'info',
    databaseUrl: checkEnvVariable('DATABASE_URL'),
    jwtSecret: checkEnvVariable('JWT_SECRET'),
    jwtExpiresIn: checkEnvVariable('JWT_EXPIRES_IN'),

} as const;