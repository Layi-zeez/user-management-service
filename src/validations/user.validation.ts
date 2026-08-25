import joi from "joi"


export const updateUserSchema = joi.object({
    firstName: joi.string().min(2).max(30),
    lastName: joi.string().min(2).max(30),
    email: joi.string().min(2).max(30)
})

