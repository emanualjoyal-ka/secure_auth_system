import Joi from "joi";

export const updateProfileValidation = Joi.object({
    name: Joi.string().min(3)
})
.min(1)
.unknown(false);


export const emailValidation=Joi.object({
    email:Joi.string().email().required()
}).unknown(false)