import prisma from "../config/prisma";
import bcrypt from "bcrypt";

const registerUser = async (email: string, password: string, firstName: string, lastName: string) => {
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


export default registerUser