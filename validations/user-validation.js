import Joi from 'joi';

export const userSchema = Joi.object({
  fname: Joi.string().min(2).max(30).required(),
  lname: Joi.string().min(2).max(30).required(),
  email: Joi.string().email().required(),
  phoneNo: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required()
});
