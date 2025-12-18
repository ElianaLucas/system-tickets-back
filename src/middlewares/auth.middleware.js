const { auth, db } = require('../config/firebase');

module.exports = () => async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token required' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = await auth.verifyIdToken(token);

    const userDoc = await db.collection('users').doc(decoded.uid).get();
    if (!userDoc.exists) {
      return res.status(403).json({ message: 'User profile not found' });
    }

    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      role: userDoc.data().role // user | operator | admin
    };

    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};
