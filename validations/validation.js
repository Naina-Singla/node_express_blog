const Joi = require("joi");

const registerValidation = (user) => {
  const joiSchema = Joi.object({
    email: Joi.string().email().min(5).max(50).required(),
    password: Joi.string().min(6).required(),
  });

  return joiSchema.validate(user);
};

const verificationValidation = (user) => {
  const joiSchema = Joi.object({
    email: Joi.string().email().min(5).max(50).required(),
    otp: Joi.string().min(4).required(),
  });

  return joiSchema.validate(user);
};

const blogValidation = (user) => {
  const joiSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    content: Joi.string().required(),
  });

  return joiSchema.validate(user);
};

module.exports = { registerValidation, verificationValidation, blogValidation };
