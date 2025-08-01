// services/monoPaymentService.js
const axios = require("axios");
const { MONO_BASE_URL, HEADERS } = require('../../config/connection/monoConfig');

const initiateMandate = async (paymentData) => {
  try {
    const response = await axios.post(
      `${MONO_BASE_URL}/v2/payments/initiate`,
      paymentData,
      { headers: HEADERS }
    );
    return response.data;
  } catch (error) {
    const errRes = error?.response?.data || error.message;
    throw new Error(JSON.stringify(errRes));
  }
};

module.exports = { initiateMandate };
