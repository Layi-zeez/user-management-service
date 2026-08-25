import prisma from "../config/prisma";
import bcrypt from "bcrypt";
import jwt, { JwtPayload } from "jsonwebtoken"
import crypto from "crypto"
import { sendResetEmail } from "./email.service";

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

export const refreshAccessToken = async (token: string) => {
    let decoded: JwtPayload
    try {
        decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET!) as unknown as JwtPayload
        }
        catch (error) {
        throw new Error("Invalid or expired refesh token")
        }
        const existingUser = await prisma.user.findUnique({
            where: {id: decoded.id} })
        if (!existingUser || existingUser.refreshToken !== token){
            throw new Error("Invalid refresh token");
        }
        const accessToken = jwt.sign({ id: existingUser.id, firstName: existingUser.firstName, lastName: existingUser.lastName, role: existingUser.role }, process.env.JWT_SECRET!, 
        { expiresIn: "15m" });
    
        return { accessToken }

    
}


export const logoutUser = async (userId: string) => {
    await prisma.user.update({
        where: {id: userId},
        data: {refreshToken: null}
    })
    return "successful"
}

export const forgetPassword = async (email: string) => {
    const user = await prisma.user.findUnique({
        where: {email}
    })
    if (!user){
        return null
    }
    const rawToken = crypto.randomBytes(32).toString("hex")
    const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");
    
    await prisma.user.update({
        where: { id: user.id },
        data: { resetToken: hashedToken, resetTokenExpiry: new Date(Date.now() + 15 * 60 * 1000) }
    })
    await sendResetEmail(user.email, rawToken);
    return { message: "If an account exists, a reset link has been sent" };
}


export const resetPassword = async (token : string, newPassword : string) => {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await prisma.user.findFirst({where: {resetToken : hashedToken}})

    if (!user) {
        throw  new Error("Invalid or expired token")
    }
    else if (!user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
        throw new Error("Invalid or expired reset token");
    }
    const hashPassword = await bcrypt.hash(newPassword, 10)

    await prisma.user.update({
        where: {id: user.id},
        data: {
            password: hashPassword,
            resetToken: null,
            resetTokenExpiry: null,
            refreshToken: null,
        }  
    })
    return {message: "Password reset succesfully"}
}
