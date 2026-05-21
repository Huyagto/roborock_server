const bcrypt = require('bcrypt');
const { bcryptSaltRounds } = require('../config');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(bcryptSaltRounds);
  return bcrypt.hash(password, salt);
};

const comparePassword = async (password, hash) => {
  return bcrypt.compare(password, hash);
};

module.exports = {
  hashPassword,
  comparePassword,
};
