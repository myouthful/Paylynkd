const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

/**
 * Generate JWT token for a given user ID
 * @param {String} userId - MongoDB user ID
 * @returns {String} JWT token
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '30d', // or '1h' for 1 hour
  });
};

/**
 * Hash the user's password before saving to DB
 * @param {String} password - Plain text password
 * @returns {String} Hashed password
 */
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

/**
 * Compare raw and hashed passwords
 * @param {String} enteredPassword - Raw password from input
 * @param {String} storedHashedPassword - Hashed password from DB
 * @returns {Boolean}
 */
const matchPassword = async (enteredPassword, storedHashedPassword) => {
  return await bcrypt.compare(enteredPassword, storedHashedPassword);
};

module.exports = {
  generateToken,
  hashPassword,
  matchPassword,
};
