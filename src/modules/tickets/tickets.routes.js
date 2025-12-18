const router = require('express').Router();
const controller = require('./tickets.controller');
const auth = require('../../middlewares/auth.middleware');

/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: Gestión de tickets de soporte
 */

/**
 * @swagger
 * /tickets:
 *   post:
 *     summary: Crear ticket
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - ticket_type
 *             properties:
 *               title:
 *                 type: string
 *                 example: Error en reproducción
 *               description:
 *                 type: string
 *                 example: La película se detiene al minuto 30
 *               ticket_type:
 *                 type: string
 *                 example: peliculas
 *     responses:
 *       201:
 *         description: Ticket creado
 */
router.post('/', auth(), controller.create);

/**
 * @swagger
 * /tickets:
 *   get:
 *     summary: Listar todos los tickets (todos los usuarios autenticados)
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 */
router.get('/', auth(), controller.getAll);

/**
 * @swagger
 * /tickets/type/{type}:
 *   get:
 *     summary: Obtener tickets por tipo (público)
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: type
 *         required: true
 *         schema:
 *           type: string
 *           example: peliculas
 */
router.get('/type/:type', controller.getByType);

module.exports = router;