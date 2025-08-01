const axios = require('axios');
const { MONO_BASE_URL, HEADERS } = require('../../config/connection/monoConfig');

/**
 * Debit a user via Mono using their mandate ID
 * @param {String} mandateId - User's mandate ID
 * @param {Number} amount - Amount in kobo
 * @param {String} reference - Unique transaction reference
 * @param {String} narration - Description of the transaction
 * @param {String} feeBearer - Who pays the fee (e.g., 'customer' or 'business')
 */
const debitUserWithMandate = async ({ mandateId, amount, reference, narration, feeBearer }) => {
  try {
    const url = `${MONO_BASE_URL}/v3/payments/mandates/${mandateId}/debit`;

    const { data } = await axios.post(
      url,
      {
        amount,
        reference,
        narration,
        fee_bearer: feeBearer,
      },
      { headers: HEADERS }
    );

    return data;
  } catch (error) {
    const errData = error.response?.data || error.message;
    throw new Error(`Mono debit failed: ${JSON.stringify(errData)}`);
  }
};

module.exports = {
  debitUserWithMandate,
};
