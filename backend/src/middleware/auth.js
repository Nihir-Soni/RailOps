const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);//req.user stores {userId:123, role:'admin', iat:1747123456, exp:1747213456} etc,which can be later used by all routes
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};
//this file is just to check if token is valid or not,if valid then only request will proceed to the route handler