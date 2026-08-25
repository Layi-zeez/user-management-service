import { getAllUsers, getUserById, deleteUser, updateUser } from "../services/user.service";
import { Response } from "express";
import { AuthRequest } from "../interfaces/auth.interface"
import { updateUserSchema } from "../validations/user.validation";




export const getAllUserController = async (req: AuthRequest, res: Response) => {
    try {
        if(req.user?.role !== "ADMIN"){
            return res.status(403).json({message: "Forbidden"})
        }
        const AllUsers = await getAllUsers()
        res.status(200).json({users: AllUsers})
    } catch (error) {
        res.status(500).json({message: (error as Error).message})
    }
}






export const getUserByIdController = async (req: AuthRequest, res: Response) => { 
    try {
        const {id} = req.params as {id: string};
        
        if (!id) {
        return res.status(400).json({ message: "User ID is required" });
        }
        if (req.user?.role !== "ADMIN" && req.user?.id !== id){
            return res.status(403).json({message: "Forbidden"})
        }
        const user = await getUserById(id)
        res.status(200).json({user})


    } catch (error) {
        res.status(404).json({message: (error as Error).message})
    }
}


export const updateUserController = async (req: AuthRequest, res: Response) => {
    try {
        const {id} = req.params as {id: string};

        if (!id) {
        return res.status(400).json({ message: "User ID is required" });
        }
        if (req.user?.role !== "ADMIN" && req.user?.id !== id){
            return res.status(403).json({message: "Forbidden"})
        }
        
        const {firstName, lastName, email} = req.body;
        const updatedUser = await updateUser(id, {firstName, lastName, email})
        res.status(200).json({updatedUser})
    } catch (error) {
        res.status(404).json({message: (error as Error).message})
    }
}

export const deleteUserController = async (req: AuthRequest, res: Response) => {
    try {
        const {id} = req.params as {id: string};
        
        if (!id) {
        return res.status(400).json({ message: "User ID is required" });
        }
        if(req.user?.role !== "ADMIN"){
            return res.status(403).json({message: "Forbidden"});
        }
        await deleteUser(id)
        res.status(200).json({message: "user deleted successfully"

        })

    } catch (error) {
        res.status(404).json({message: (error as Error).message})
    }
}