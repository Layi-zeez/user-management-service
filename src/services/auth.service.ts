import prisma from "../config/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const registerUser = async (email: string, password: string, firstName: string, lastName: string) => {
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });
    if (existingUser){
        throw new Error("User already exist")
    }
    const hashPassword = await bcrypt.hash(password, 10)
    const newUser = await prisma.user.create({data: {email, lastName, password: hashPassword, firstName}})
    return newUser;

}

export const loginUser = async (email: string, password: string) => {
    const existingUser = await prisma.user.findUnique({
        where: {email},
    });
    if (!existingUser){
        throw new Error("Invalid credential")
    }
    else if (await bcrypt.compare(password, existingUser.password) === false){
        throw new Error("Invalid credential")
    }
    const accessToken = jwt.sign({ id: existingUser.id, firstName: existingUser.firstName, lastName: existingUser.lastName, role: existingUser.role }, process.env.JWT_SECRET!, 
        { expiresIn: "15m" })
    const refreshToken= jwt.sign({ id: existingUser.id, firstName: existingUser.firstName, lastName: existingUser.lastName, role: existingUser.role }, process.env.JWT_REFRESH_SECRET!, 
        { expiresIn: "7d" })
    await prisma.user.update({
        where: {id: existingUser.id},
        data: {refreshToken}
    })
    return { accessToken, refreshToken, existingUser }
}


