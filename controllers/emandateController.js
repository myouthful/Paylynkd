const { initiateMandate } = require("../services/monoService/emandate");
const moment = require("moment");
const User = require("../models/userModel"); 

const generateReference = () => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `paylynkd-${timestamp}-${random}`;
};

const initiateMandateController = async (req, res) => {
  const { redirectUrl } = req.body;

  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    if (!user.monoAccountId) {
      return res.status(400).json({ message: "Mono account not linked to user" });
    }

    const reference = generateReference();
    const today = moment().format("YYYY-MM-DD");
    const oneYearLater = moment().add(1, "year").format("YYYY-MM-DD");

    const payload = {
      amount: 50000,
      type: "recurring-debit",
      method: "mandate",
      mandate_type: "emandate",
      debit_type: "variable",
      description: `Recurring payment for ${user.name || user.email}`,
      reference,
      redirect_url: redirectUrl,
      customer: {
        id: user.monoAccountId,
      },
      start_date: today,
      end_date: oneYearLater,
      meta: {
        userId: user._id.toString(),
      },
    };

    const result = await initiateMandate(payload);

    // Save mandate_id to user's document
    await User.findByIdAndUpdate(user._id, {
      mandateId: result?.data?.mandate_id,
    });

    res.status(200).json(result);
  } catch (error) {
    console.error("Mandate initiation error:", error);
    res.status(500).json({
      message: "Mandate initiation failed",
      error: error.message,
    });
  }
};

module.exports = { initiateMandateController };
