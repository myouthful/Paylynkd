const User = require('../models/User');
const { debitUserWithMandate } = require('../services/monoService/debit');

/**
 * Debit a user from the mandate ID stored on their profile
 * @route POST /api/mono/debit/:userId
 */
const debitUserController = async (req, res) => {
  const { userId } = req.body;
  const { amount, reference, narration, feeBearer = 'customer' } = req.body;

  try {
    const user = await User.findById(userId);

    if (!user || !user.mandateId) {
      return res.status(400).json({ message: 'User or mandate ID not found.' });
    }

    const response = await debitUserWithMandate({
      mandateId: user.mandateId,
      amount,
      reference,
      narration,
      feeBearer,
    });

    return res.status(200).json(response);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  debitUserController,
};
