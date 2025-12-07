import * as authService from "../services/auth-service.js";
import errResp from "../errors/error-response.js";
import {verifyToken} from "../utils/jwt.js";
export const register = async (req, res) => {
    const result = await authService.registerUser(req.body);
    res.status(201).json(result);
};
export const verify = async (req, res) => {
    let { token } = req.body;
    if(! token) token = req.query.token;
    if(! token) throw errResp.badRequestError("Token is required");
    const userFromToken = verifyToken(token);
    if(userFromToken.verifyKey==undefined)
        throw errResp.unauthorizedError("Invalid verification data");
    const result = await authService.verifyEmail(userFromToken);
    res.status(200).json(result);
};
export async function login(req, res) {
    const user = req.body;
// console.log(user);
    const {access_token, refresh_token} = await authService.login(user);
    await addCookie(res,refresh_token);
    res.status(200).json({access_token: access_token});
};
async function addCookie(res, refreshToken) {
    res.cookie("refresh_token"
        , refreshToken,{
            httpOnly: true, // This makes the cookie inaccessible to client-side JavaScript
            secure: process.env.NODE_ENV === 'production', // Recommended: set to true in production for HTTPS
            maxAge: 7*24*60*60*1000, // Cookie expires in 7 days (in milliseconds)
            sameSite: 'Strict' // Or 'Lax' for enhanced security against CSRF
        });
}
export async function refreshToken(req, res) {
    const token = req.cookies.refresh_token;
// console.log('refresh_token:',token);
    if (!token) throw errResp.unauthorizedError("Refresh Token is required");
    const user = await verifyToken(token);
    const accessToken = await authService.refreshToken(user);
    res.status(200).json({access_token: accessToken});
}