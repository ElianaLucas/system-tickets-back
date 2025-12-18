const { db } = require('../../config/firebase');
const { v4: uuidv4 } = require('uuid');

const COLLECTION = 'interactions';

exports.createInteraction = async ({ ticket_id, message, operator_id }) => {
  const id = uuidv4();

  const interaction = {
    id,
    ticket_id,
    message,
    operator_id,
    created_at: new Date()
  };

  await db.collection(COLLECTION).doc(id).set(interaction);

  return interaction;
};

exports.getByTicket = async (ticketId) => {
  const snapshot = await db
    .collection(COLLECTION)
    .where('ticket_id', '==', ticketId)
    .orderBy('created_at', 'asc')
    .get();

  return snapshot.docs.map(doc => doc.data());
};
