const router = require('express').Router();
const controller = require('./users.controller');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Gestión de usuarios
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear usuario (Auth + Firestore)
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: user123@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *               role:
 *                 type: string
 *                 example: user
 */
router.post('/', controller.createProfile);

/**
 * @swagger
 * /users/{uid}:
 *   get:
 *     summary: Obtener perfil de usuario (público)
 *     tags: [Users]
 */
/**
 * @swagger
 * /users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Lista de usuarios
 */
router.get('/', controller.getAll);

router.get('/:uid', controller.getProfile);
router.post('/set-role', controller.setUserRole);
module.exports = router;

