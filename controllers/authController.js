const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');//import user Model


// handling the user Registration
exports.register = async (req, res, next) => {
  try {
    //extraction of data by request body
    const { username, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10); //10 run to make hassed more secured
    const user = await User.create({ username, email, password: hashed });
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    next(err);
  }
};

// handling the user Log In and created jwt token after successfully log in
exports.login = async (req, res, next) => {
  try {
    
    //extraction of data by request body
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });//find user by email is database
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // generate JWT token with user ID as payload, with 1 day validity
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token });
  } catch (err) {
    next(err);
  }
};