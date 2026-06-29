const User = require('../models/User');
const { getChannel } =
require('../config/rabbitmq');
const userService = require('../services/userService');
const createUser = async (req, res) => {

    try {

        const user =
            await userService.createUser(
                req.body
            );

        const channel =
            getChannel();

        channel.sendToQueue(
            'usuarios',
            Buffer.from(
                `Usuario creado: ${user.name}`
            )
        );

        res.status(201).json(user);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getUsers = async (req, res) => {

    try {

        const users = await userService.getUsers(req.query);

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const getUserById = async (req, res) => {
    try {

        const user = await userService.getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({   
                message: 'Usuario no encontrado'
            });
        }

        res.status(200).json(user);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};
const updateUser = async (req, res) => {

    try {

        const user = await userService.updateUser(
    req.params.id,
    req.body
);

        if (!user) {
            return res.status(404).json({
                message: 'Usuario no encontrado'
            });
        }

        res.status(200).json(user);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const deleteUser = async (req, res) => {

    try {

        const user = await userService.deleteUser(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'Usuario no encontrado'
            });
        }

        res.status(200).json({
            message: 'Usuario eliminado correctamente'
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        console.log("Email recibido:", email);
        console.log("Password recibida:", password);

        const user = await User.findOne({ email });

        console.log("Usuario encontrado:", user);

        if (!user) {
            return res.status(401).json({
                message: 'Credenciales incorrectas'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        console.log("Coincide contraseña:", isMatch);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Credenciales incorrectas'
            });
        }


        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        res.status(200).json({
    token,
    role: user.role,
    name: user.name,
    email: user.email
});

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    loginUser
};