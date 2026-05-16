module.exports = (requiredRole) => {
  return (req, res, next) => {
    if (req.user && req.user.role === requiredRole) {
      next();
    } else {
      res.status(403).json({ error: 'Forbidden: Insufficient privileges' });
    }
  };
};
/*
Why roleGuard?
While auth.js ensures ONLY logged-in users can access routes, it doesn't check WHO they are.

Example:
When user clicks "Admin Panel", auth.js confirms: "Yes, someone is logged in."
roleGuard.js steps in and confirms: "OK, but is the logged-in person actually an Admin?"
If a normal user tries to access the Admin Panel, roleGuard blocks them.
*/
