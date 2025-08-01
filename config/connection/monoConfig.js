// config/monoconfig.js
require('dotenv').config();

const MONO_SECRET_KEY = process.env.MONO_SECRET_KEY;
const MONO_BASE_URL = 'https://api.withmono.com';

if (!MONO_SECRET_KEY) {
  throw new Error('MONO_SECRET_KEY is not defined in your environment variables.');
}

module.exports = {
  MONO_SECRET_KEY,
  MONO_BASE_URL,
  HEADERS: {
    Authorization: `Bearer ${MONO_SECRET_KEY}`,
    'Content-Type': 'application/json'
  }
};
