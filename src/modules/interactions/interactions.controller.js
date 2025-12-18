const service = require('./interactions.service');
const { db } = require('../../config/firebase');

/**
 * @swagger
 * components:
 *   schemas:
 *     Interaction:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: ID único de la interacción
 *         ticket_id:
 *           type: string
 *           description: ID del ticket relacionado
 *         user_id:
 *           type: string
 *           description: ID del usuario que creó la interacción
 *         message:
 *           type: string
 *           description: Contenido del mensaje de la interacción
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: Fecha de creación de la interacción
 */

exports.create = async (req, res) => {
  try {
    const { ticket_id, message } = req.body;

    if (!ticket_id || !message) {
      return res.status(400).json({
        message: 'ticket_id y message son obligatorios'
      });
    }

    const operator_id = req.user.uid; // viene del auth middleware

    const interaction = await service.createInteraction({
      ticket_id,
      message,
      operator_id
    });

    res.status(201).json(interaction);
  } catch (error) {
    console.error('Error al crear interacción:', error);
    res.status(500).json({
      message: 'Error interno al crear interacción'
    });
  }
};

/**
 * @swagger
 * /interactions:
 *   get:
 *     summary: Obtener todas las interacciones
 *     description: Devuelve una lista paginada de interacciones con filtros opcionales
 */
exports.getAll = async (req, res) => {
  try {
    // Removed authentication check for development

    // Obtener parámetros de consulta
    const { ticket_id, user_id, limit = 10, page = 1 } = req.query;
    const limitNum = Math.min(parseInt(limit, 10), 100) || 10;
    const pageNum = Math.max(parseInt(page, 10), 1) || 1;
    const offset = (pageNum - 1) * limitNum;

    // Construir consulta
    let query = db.collection('interactions');
    
    // Aplicar filtros
    if (ticket_id) {
      query = query.where('ticket_id', '==', ticket_id);
    }
    
    if (user_id) {
      query = query.where('user_id', '==', user_id);
    }

    // Ordenar por fecha de creación (más recientes primero)
    query = query.orderBy('created_at', 'desc');

    // Obtener total de documentos para paginación
    const countSnapshot = await query.count().get();
    const total = countSnapshot.data().count;
    const totalPages = Math.ceil(total / limitNum);

    // Aplicar paginación
    query = query.limit(limitNum).offset(offset);

    // Ejecutar consulta
    const snapshot = await query.get();
    const interactions = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // Devolver respuesta con metadatos de paginación
    res.json({
      success: true,
      count: interactions.length,
      total,
      page: pageNum,
      totalPages,
      data: interactions
    });

  } catch (error) {
    console.error('Error al obtener interacciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener las interacciones',
      error: error.message
    });
  }
};

/**
 * @swagger
 * /interactions/ticket/{ticketId}:
 *   get:
 *     summary: Obtener interacciones por ticket
 *     description: Devuelve una lista de interacciones para un ticket específico
 */
exports.getByTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const interactions = await service.getByTicket(ticketId);

    res.json({
      success: true,
      count: interactions.length,
      data: interactions
    });
  } catch (error) {
    console.error('Error al obtener interacciones por ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener las interacciones del ticket',
      error: error.message
    });
  }
};
