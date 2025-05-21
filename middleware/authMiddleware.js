const jwt = require('jsonwebtoken');

//middleware to authenticate the user by jwt(json web token )
module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;//get autorization header by request
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });//token not present

  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.userId = decoded.userId;
    next();
  });
};