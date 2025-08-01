// controllers/bankController.js
const { getBankList } = require('../services/monoService/banklist');

const fetchBanks = async (req, res) => {
  try {
    const banks = await getBankList();
    res.status(200).json({ success: true, banks });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve banks',
      error: error.message,
    });
  }
};

module.exports = {
  fetchBanks,
};
