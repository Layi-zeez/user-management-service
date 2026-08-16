import { access } from "node:fs";
import  {loginUser, registerUser}  from "../services/auth.service"
import { Request, Response } from "express";
import { PrismaClientRustPanicError } from "@prisma/client/runtime/library";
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


export const login = async (req: Request, res: Response) => {
    try {
        const {email, password} = req.body
        const result = await loginUser(email, password)
        res.status(200).json({
            message: "User login successfully",
            accessToken: result.accessToken, 
            refreshToken: result.refreshToken,
            user: {
                id: result.existingUser.id,
                email: result.existingUser.email,
                firstName: result.existingUser.firstName,
                lastName: result.existingUser.lastName,
                role: result.existingUser.role,
            },

        })

    } catch (error){
        res.status(401).json({message: (error as Error).message})

    }
}