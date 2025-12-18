const redis = require('../config/redis');
const { db } = require('../config/firebase');

console.log('Batch Worker iniciado...');

async function processQueue() {
  while (true) {
    try {
      const task = await redis.brpop('ticket_tasks', 0);
      const taskData = JSON.parse(task[1]); // asumimos que la tarea se envía en JSON
      console.log('Procesando tarea:', taskData);

      switch(taskData.type) {
        case 'close_old_tickets':
          await closeOldTickets();
          break;
        case 'send_email':
          await sendEmail(taskData.payload);
          break;
        default:
          console.log('Tipo de tarea desconocido:', taskData.type);
      }

    } catch (err) {
      console.error('Error procesando tarea:', err.message);
    }
    await new Promise(resolve => setTimeout(resolve, 100));

  }

}

// Función de ejemplo: cerrar tickets antiguos
async function closeOldTickets() {
  const snapshot = await db
    .collection('tickets')
    .where('status', '==', 'open')
    .get();

  snapshot.forEach(async (doc) => {
    const data = doc.data();
    const created = data.created_at.toDate();
    const diffDays = (Date.now() - created) / (1000 * 60 * 60 * 24);

    if (diffDays > 30) {
      await doc.ref.update({ status: 'closed' });
      console.log(`Ticket cerrado: ${doc.id}`);
    }
  });
}

async function sendEmail(payload) {
  console.log('Enviando email a:', payload.email);
}

processQueue();
