'use strict';

const { verifyAccessToken } = require('../utils/jwt.util');
const { AuthFailureError, ForbiddenError } = require('../core');

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthFailureError('Missing access token');
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyAccessToken(token);

    req.user = decoded;

    return next();
  } catch (error) {
    return next(new AuthFailureError('Invalid or expired access token'));
  }
};

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AuthFailureError('Unauthorized'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new ForbiddenError('You do not have permission'));
    }

    return next();
  };
};

module.exports = {
  authenticate,
  authorize,
};
