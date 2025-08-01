// services/monoService.js
const axios = require('axios');
const { MONO_BASE_URL, HEADERS } = require('../../config/connection/monoConfig');

const getBankList = async () => {
  try {
    const response = await axios.get(`${MONO_BASE_URL}/v3/banks/list`, {
      headers: HEADERS,
    });

    const { status, data } = response.data;
    if (status !== 'successful') {
      throw new Error('Failed to fetch bank list from Mono.');
    }

    return data.banks;
  } catch (error) {
    console.error('Mono getBankList error:', error.message);
    throw error;
  }
};

module.exports = {
  getBankList,
};
