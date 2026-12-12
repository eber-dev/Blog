import jwt from 'jsonwebtoken';

export const optionalAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
        } catch (error) {
            // Si el token es inválido, simplemente lo ignoramos (como si fuera anónimo)
        }
    }
    next();
};
