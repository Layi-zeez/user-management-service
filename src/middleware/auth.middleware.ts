import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { AuthRequest, JwtPayload} from "../interfaces/auth.interface";



export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization
    if(!authHeader || !authHeader.startsWith("Bearer "))
         return res.status(401).json({message: "No token provided"});
    const token = authHeader.split(" ")[1];
    if (!token){
        return res.status(401).json({message: "No token provided"});
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as unknown as JwtPayload;
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({message: "Invalid or expired token"})
    } 
}