const checkRole = require('../middleware/roleMiddleware');
const express = require('express');
const { validateUser } = require('../middleware/validationMiddleware');
const upload = require('../middleware/uploadMiddleware');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    loginUser
} = require('../controllers/userController');

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Crear usuario
 *     tags:
 *       - Usuarios
 *     responses:
 *       201:
 *         description: Usuario creado
 */
router.post('/', validateUser, createUser);
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags:
 *       - Usuarios
 *     responses:
 *       200:
 *         description: Lista de usuarios
 */
router.get('/', getUsers);
/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags:
 *       - Usuarios
 *     responses:
 *       200:
 *         description: Login exitoso
 */
router.post('/login', loginUser);
/**
 * @swagger
 * /api/users/profile:
 *   get:
 *     summary: Obtener perfil del usuario autenticado
 *     tags:
 *       - Usuarios
 *     responses:
 *       200:
 *         description: Perfil obtenido
 */
router.get('/profile', verifyToken, (req, res) => {
    res.status(200).json({
        message: 'Ruta protegida',
        user: req.user
    });
});
/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Obtener usuario por ID
 *     tags:
 *       - Usuarios
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario encontrado
 */

router.get('/:id', getUserById);
/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Actualizar usuario
 *     tags:
 *       - Usuarios
 *     responses:
 *       200:
 *         description: Usuario actualizado
 */
router.put(
    '/:id',
    verifyToken,
    checkRole('admin'),
    updateUser
);
/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Eliminar usuario
 *     tags:
 *       - Usuarios
 *     responses:
 *       200:
 *         description: Usuario eliminado
 */
router.delete(
    '/:id',
    verifyToken,
    checkRole('admin'),
    deleteUser
);
router.post(
    '/upload',
    upload.single('file'),
    (req, res) => {

        if (!req.file) {
            return res.status(400).json({
                message: 'No se recibió ningún archivo'
            });
        }

        res.status(200).json({
            message: 'Archivo subido correctamente',
            file: req.file.filename
        });

    }
);
module.exports = router;
