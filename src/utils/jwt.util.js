const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpiresIn, jwtRefreshSecret, jwtRefreshExpiresIn } = require('../config');
const { BadRequestError } = require('../core');

const generateAccessToken = (payload) => {
  return jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiresIn });
};

const generateRefreshToken = (payload) => {
  return jwt.sign(payload, jwtRefreshSecret, { expiresIn: jwtRefreshExpiresIn });
};

const generateResetToken = (payload) => {
  return jwt.sign({ ...payload, purpose: 'password_reset' }, jwtSecret, { expiresIn: jwtExpiresIn });
};

const verifyAccessToken = (token) => {
   return jwt.verify(token, jwtSecret);
};

const verifyRefreshToken = (token) => {
  return jwt.verify(token, jwtRefreshSecret);
};
 
const verifyResetToken = (token) => {
  const decoded = jwt.verify(token, jwtSecret);
  if (decoded.purpose !== 'password_reset') {
    throw new BadRequestError('Token is not valid for password reset');
  }
  return decoded;
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  generateResetToken,
  verifyAccessToken,
  verifyRefreshToken,
  verifyResetToken,
};
