const { body, validationResult } = require('express-validator');

const validateUser = [

    body('name')
        .notEmpty()
        .withMessage('El nombre es obligatorio'),

    body('email')
        .isEmail()
        .withMessage('Debe ingresar un correo válido'),

    body('password')
        .isLength({ min: 6 })
        .withMessage('La contraseña debe tener al menos 6 caracteres'),

    body('role')
        .isIn(['admin', 'user'])
        .withMessage('Rol inválido'),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({
                errors: errors.array()
            });

        }

        next();

    }

];

module.exports = {
    validateUser
};