import { AuthRequest } from "../interfaces/auth.interface";
import  {loginUser, registerUser, refreshAccessToken, logoutUser, forgetPassword, resetPassword}  from "../services/auth.service"
import { Request, Response } from "express";
export const register = async (req: Request, res: Response) => {
    try {
       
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
        //destruction from the body
       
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



export const refreshAccessTokenController = async (req: Request, res: Response) => {
    try {
        //destruction from the body

        const {refreshToken} = req.body
        if (!refreshToken){
            return res.status(400).json({ message: "Refresh token is required" })
        }
        const result = await refreshAccessToken(refreshToken)
        res.status(200).json({
            message:"successful",
            accessToken: result.accessToken
        })
    } catch (error) {
        res.status(401).json({message: (error as Error).message})
    }
}

export const logOutController = async (req: AuthRequest, res: Response) => {
    try {
        //destruction from the token hat is secured 
        const userId = req.user?.id
        //checking if it the right person
        if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    await logoutUser(userId)
    res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
}


export const forgetPasswordController = async (req: Request, res: Response) => {
    try {
        const {email} = req.body
        const rawToken = await forgetPassword(email)
        res.status(200).json({
        message: "If an account exists with that email, a reset token has been generated",
        resetToken: rawToken,
        });
    } catch (error) {
        res.status(500).json({message: (error as Error).message})
    }
}

export const resetPasswordController = async(req:Request, res:Response) => {
    try {
        const {token, newPassword} = req.body
        const message = await resetPassword(token, newPassword)
        res.status(200).json(message)
    } catch (error) {
        res.status(400).json({message: (error as Error).message})
    }

}