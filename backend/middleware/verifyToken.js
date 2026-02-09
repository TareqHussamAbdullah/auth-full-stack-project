import jwt, { decode } from "jsonwebtoken"

export const verifyToken = (req, res, next) => {
    const token = req.cookies.token;
    if(!token) return res.status(400).json({success: false, message : "unauthorized"})
    try {
    const  decoded = jwt.verify(token, process.env.JWT_KEY)
    if(!decoded) return res.status(400).json({success: false, message : "unauthorized"})

    req.userId = decoded.userId;
    next();

    } catch (error) {
        return res.status(400).json({success: false, message : error.message})
    }
}