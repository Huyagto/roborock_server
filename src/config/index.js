'use strict';

const env = require('./env.config');

const config = { ...env };

Object.defineProperty(config, 'database', {
  enumerable: true,
  get: () => require('./database.config'),
});

module.exports = Object.freeze(config);