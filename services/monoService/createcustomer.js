// services/monoService.js
const axios = require('axios');

const MONO_SECRET_KEY = process.env.MONO_SECRET_KEY;

async function createMonoCustomer(user) {
  const options = {
    method: 'POST',
    url: 'https://api.withmono.com/v2/customers',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'mono-sec-key': MONO_SECRET_KEY,
    },
    data: {
      identity: {
        type: 'bvn',
        number: user.bvn, 
      },
      email: user.email,
      type: 'individual',
      first_name: user.first_name,
      last_name: user.last_name,
      address: user.address,
      phone: user.phone,
    },
  };

  try {
    const response = await axios.request(options);
    return response.data;
  } catch (error) {
    console.error('Mono customer creation failed:', error?.response?.data || error.message);
    throw new Error('Mono customer creation failed');
  }
}

module.exports = { createMonoCustomer };
