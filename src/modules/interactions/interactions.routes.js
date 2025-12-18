const router = require('express').Router();
const controller = require('./interactions.controller');
const auth = require('../../middlewares/auth.middleware');

/**
 * @swagger
 * tags:
 *   name: Interactions
 *   description: Interacciones de tickets
 */

/**
 * @swagger
 * /interactions:
 *   get:
 *     summary: Listar todas las interacciones (público)
 *     tags: [Interactions]
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /interactions:
 *   post:
 *     summary: Crear interacción
 *     tags: [Interactions]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', auth(), controller.create);

/**
 * @swagger
 * /interactions/ticket/{ticketId}:
 *   get:
 *     summary: Obtener interacciones por ticket
 *     tags: [Interactions]
 *     parameters:
 *       - in: path
 *         name: ticketId
 *         required: true
 *         schema:
 *           type: string
 */
router.get('/ticket/:ticketId', controller.getByTicket);

module.exports = router;
