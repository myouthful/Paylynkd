const User = require('../models/userModel');
const { generateToken, hashPassword, matchPassword } = require('../services/authService');
const { createMonoCustomer } = require('../services/monoService/createcustomer');
const MonoLog = require('../models/monolog');

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */


const registerUser = async (req, res) => {
  const { firstname, lastname, othername, email, password, phone, address, bvn } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      firstname,
      lastname,
      othername,
      email,
      password: hashedPassword,
      phone,
      address,
      bvn,
    });


    try {
      const monoResponse = await createMonoCustomer({
        first_name: firstname,
        last_name: lastname,
        email,
        phone,
        address,
        bvn,
      });

      await MonoLog.create({
        userId: user._id,
        requestPayload: {
          first_name: firstname,
          last_name: lastname,
          email,
          phone,
          address,
          bvn,
        },
        responseData: monoResponse,
        status: monoResponse?.status === 'successful' ? 'success' : 'failed',
      });


      if (monoResponse?.status === 'successful') {
        await User.findByIdAndUpdate(user._id, {
          monoAccountId: monoResponse.data.id,
        });
      } else {
        console.warn('Mono returned non-success response');
      }
    } catch (monoErr) {
      console.error('Mono customer creation error:', monoErr.message);
      // You can optionally log or notify the frontend
    }

    if (user) {
      res.status(201).json({
        _id: user._id,
        firstname: user.firstname,
        lastname: user.lastname,
        othername: user.othername,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};



/**
 * @desc    Login user & get token
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {

    const user = await User.findOne({ email });

    if (user && (await matchPassword(password, user.password))) {
      res.json({
        _id: user._id,
        firstname: user.firstname,
        lastname: user.lastname,
        othername: user.othername,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { registerUser, loginUser };
