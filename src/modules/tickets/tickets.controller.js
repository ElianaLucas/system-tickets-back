const service = require('./tickets.service');
const { db } = require('../../config/firebase');
const { auth } = require('../../config/firebase'); // 👈 AGREGAR ESTA LÍNEA

const VALID_TYPES = ['peliculas', 'series', 'obras', 'eventos'];

exports.create = async (req, res) => {
  try {
    const { title, description, ticket_type } = req.body;

    if (!req.user?.uid) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (!title || !description || !ticket_type) {
      return res.status(400).json({ message: 'Missing data' });
    }

    const type = ticket_type.toLowerCase();
    if (!VALID_TYPES.includes(type)) {
      return res.status(400).json({ message: 'Invalid ticket type' });
    }

    const ticket = await service.createTicket({
      title,
      description,
      ticket_type: type,
      user_id: req.user.uid
    });

    res.status(201).json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getByType = async (req, res) => {
  const tickets = await service.getTicketsByType(req.params.type);
  res.json(tickets);
};

exports.getAll = async (req, res) => {
  if (!['admin', 'operator', 'user'].includes(req.user.role)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const snap = await db.collection('tickets').orderBy('created_at', 'desc').get();
  const tickets = snap.docs.map(d => ({ id: d.id, ...d.data() }));

  res.json(tickets);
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
