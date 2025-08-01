// controllers/bankController.js
const User = require("../models/User");
const { createMonoCustomer } = require("../services/monoService/createcustomer");

exports.registerUser = async (req, res) => {
  const { first_name, last_name, email, address, phone, bvn } = req.body;

  if (!first_name || !last_name || !email || !address || !phone || !bvn) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    // Save to local database
    const user = new User({ first_name, last_name, email, address, phone, bvn });
    await user.save();

    // Create Mono customer
    const monoCustomer = await createMonoCustomer({
      first_name,
      last_name,
      email,
      phone,
      address,
      bvn
    });

    if (monoCustomer?.status === "successful") {
      return res.status(201).json({
        message: "User and Mono customer created successfully",
        localUser: user,
        monoCustomer: monoCustomer.data
      });
    }

    return res.status(201).json({
      message: "User created but Mono failed",
      localUser: user,
      monoError: monoCustomer
    });

  } catch (error) {
    if (error?.message?.includes("duplicate key")) {
      return res.status(409).json({ message: "User already exists" });
    }

    if (error?.message?.includes("Customer already exists")) {
      return res.status(409).json({ message: "Mono customer already exists" });
    }

    console.error("Registration error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error
    });
  }
};
