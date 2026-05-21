'use strict';

require('dotenv').config();

const requiredEnv = [
  'DATABASE_URL',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET',
  'JWT_REFRESH_EXPIRES_IN',
  'EMAIL_USER',
  'EMAIL_CLIENT_ID',
  'EMAIL_CLIENT_SECRET',
  'EMAIL_REDIRECT_URI',
  'EMAIL_REFRESH_TOKEN',
];

requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required env: ${key}`);
  }
});

const env = {
  port: Number(process.env.PORT || 3000),

  databaseUrl: process.env.DATABASE_URL,

  bcryptSaltRounds: Number(process.env.BCRYPT_SALT_ROUNDS || 10),

  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',

  otpExpiresInMinutes: Number(process.env.OTP_EXPIRES_IN_MINUTES || 5),

  emailUser: process.env.EMAIL_USER,
  emailClientId: process.env.EMAIL_CLIENT_ID,
  emailClientSecret: process.env.EMAIL_CLIENT_SECRET,
  emailRedirectUri: process.env.EMAIL_REDIRECT_URI,
  emailRefreshToken: process.env.EMAIL_REFRESH_TOKEN,
};

module.exports = Object.freeze(env);