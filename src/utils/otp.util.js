const OTP_EXPIRES_IN_MINUTES = require('../config/env.config').otpExpiresInMinutes;

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const getOtpExpiresAt = () => {
  const now = new Date();
  return new Date(now.getTime() + OTP_EXPIRES_IN_MINUTES * 60000);
};

module.exports = {
  generateOTP,
  getOtpExpiresAt
};