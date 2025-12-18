const { db } = require('../../config/firebase');
const redis = require('../../config/redis');

const COLLECTION = 'tickets';

/**
 * Crear ticket
 */
exports.createTicket = async ({ title, description, ticket_type, user_id }) => {
  const ref = db.collection(COLLECTION).doc();

  const ticket = {
    title,
    description,
    ticket_type,
    user_id,
    status: 'open',
    created_at: new Date()
  };

  await ref.set(ticket);

  // invalidación de cache (no bloqueante)
  redis.del(`tickets:${ticket_type}`).catch(() => {});

  return { id: ref.id, ...ticket };
};

/**
 * Obtener tickets por tipo (con cache)
 */
exports.getTicketsByType = async (type) => {
  const cacheKey = `tickets:${type}`;
  const cached = await redis.get(cacheKey);

  if (cached) return JSON.parse(cached);

  const snap = await db
    .collection(COLLECTION)
    .where('ticket_type', '==', type)
    .orderBy('created_at', 'desc')
    .limit(100)
    .get();

  const tickets = snap.docs.map(d => ({ id: d.id, ...d.data() }));

  redis.setex(cacheKey, 120, JSON.stringify(tickets)).catch(() => {});
  return tickets;
};

/**
 * Obtener todos los tickets (público)
 */
exports.getAllTickets = async () => {
  const snap = await db
    .collection(COLLECTION)
    .orderBy('created_at', 'desc')
    .limit(50)
    .get();

  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};
