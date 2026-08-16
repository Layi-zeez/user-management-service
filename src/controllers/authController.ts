import  registerUser  from "../services/auth.service"
import { Request, Response } from "express";
export const register = async (req: Request, res: Response) => {
    try {
        //destruction 
        const {email, password, firstName, lastName} = req.body
        //creating a new user
        const newUser = await registerUser(email, password, firstName, lastName)
        res.status(201).json({
            message: "User register successfully",
            user: {id: newUser.id, email: newUser.email, firstName: newUser.firstName, lastName: newUser.lastName, role: newUser.role}
        })
    } catch (error) {
        //as Error is a type assertion
        res.status(400).json({message: ( error as Error).message})
        
    }
} 