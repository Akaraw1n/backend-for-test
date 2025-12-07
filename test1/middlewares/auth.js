import 'dotenv/config';
import * as jwtUtil from "../utils/jwt.js";
import errResp from "../errors/error-response.js";
export const authorize = (... roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            const error = errResp.forbiddenError('Access denied for role: ' + req.user.role);
            next(error);
        }
        next();
    };
};
export const authenticate = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        const err =
            errResp.unauthorizedError('No token provided');
        return next(err);
    }
    try {
    const token = authHeader.split(" ")[1];
    const claims = await jwtUtil.verifyToken(token);
    if (!claims) {
        const error =
            errResp.unauthorizedError("Invalid token");
        return next(error)
    } else {
        req.user = claims;
        return next();
    }
} catch (err) {
    err.status = 401;
    return next(err);
}
};