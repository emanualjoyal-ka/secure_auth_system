import Joi from "joi";

export const registerValidation=Joi.object({
    name:Joi.string().min(3).required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(6).required()
}).unknown(false);

export const loginValidation=Joi.object({
    email:Joi.string().email().required(),
    password:Joi.string().min(6).required(),
    reactivate: Joi.boolean().optional().default(false)
}).unknown(false);