const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    console.log('HEADER:', authHeader);

    if (!authHeader) {
        return res.status(401).json({
            message: 'Token requerido'
        });
    }

    const token = authHeader.split(' ')[1];

    console.log('TOKEN:', token);
    console.log('SECRET:', process.env.JWT_SECRET);

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        console.log('DECODED:', decoded);

        req.user = decoded;

        next();

    } catch (error) {

        console.log('ERROR JWT:', error.message);

        return res.status(401).json({
            message: 'Token inválido'
        });

    }

};

module.exports = verifyToken;