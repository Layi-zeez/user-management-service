import { Request } from "express";

export interface JwtPayload {
    id: string,
    firstName: string,
    lastName: string,
    role: string,
}

export interface AuthRequest extends Request {
    user?: JwtPayload;
}