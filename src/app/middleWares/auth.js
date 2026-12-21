import jwt from 'jsonwebtoken';
import authConfig from '../../config/auth.js';

const authMiddleWar = (request, response, next) => {
    const authToken = request.headers.authorization;

    if (!authToken) {
        return response.status(401).json({
            error: 'token not provided'
        });
    }

    const token = authToken.split(' ')[1];

    jwt.verify(token, authConfig.secret, (error, decoded) => {

        if (error) {
            return response.status(401).json({
                error: 'token is invalid'
            });
        }

        request.userId = decoded.id;
        request.userName = decoded.name;
        request.userIsAdmin = decoded.admin;

        return next();
    });
};

export default authMiddleWar;