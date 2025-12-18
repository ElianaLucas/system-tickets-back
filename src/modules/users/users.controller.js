const service = require('./users.service');
const { auth } = require('../../config/firebase');
exports.createProfile = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'email and password are required'
      });
    }

    const user = await service.createUserProfile({
      email,
      password,
      role: role || 'user'
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await service.getUserProfile(req.params.uid);
    res.json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    // 🔐 SOLO ADMIN
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const users = await service.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.setUserRole = async (req, res) => {
  try {
    const { uid, role } = req.body;
    
    if (!uid || !role) {
      return res.status(400).json({ message: 'uid and role required' });
    }
    
    if (!['user', 'operator', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    
    // Asignar custom claim
    await auth.setCustomUserClaims(uid, { role });
    
    res.json({ message: 'Role assigned successfully', uid, role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};