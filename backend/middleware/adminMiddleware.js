// Middleware to verify if the user is an admin
export const isAdmin = async (req, res, next) => {
  try {
    // Note: User object should be available if verifyToken is used before this
    // If not, we fetch it here
    const User = (await import('../models/User.js')).default;
    const user = await User.findById(req.userId);

    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }

    next();
  } catch (error) {
    console.error('Admin middleware error:', error);
    res.status(500).json({ message: 'Internal server error while verifying admin status.' });
  }
};
