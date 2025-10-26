const {
  registerValidation,
  verificationValidation,
} = require("../validations/validation");
const model = require("../models/index");
const message = require("../constant/message");
const { createOTP } = require("../utils/create_otp");
const { mailSend } = require("../utils/mail");
const dayjs = require("dayjs");
const { createToken } = require("../utils/token_generate");

module.exports.register = async (data) => {
  try {
    const { error } = registerValidation(data);
    if (error) {
      return { message: error.details[0].message, success: false };
    }
    const { email, password } = data;
    const findUser = await model.register.findOne({ email });
    if (findUser) {
      return { message: message.en.USER_EXIST, success: false };
    }
    const otp = createOTP();
    mailSend(email, otp);
    const expiryAt = dayjs().add(1, "minute").toDate();
    await model.register.create({
      email,
      password,
      otp,
      expiryAt,
    });
    return { message: message.en.REGISTER, success: true };
  } catch (error) {
    throw error;
  }
};

module.exports.verification = async (data) => {
  try {
    const { error } = verificationValidation(data);
    if (error) {
      return { message: error.details[0].message, success: false };
    }
    const { email, otp } = data;
    const findUser = await model.register.findOne({ email, otp });
    if (!findUser) {
      return { message: message.en.INVALID_OTP, success: false };
    }

    const entryExists = await model.users.findOne({ email });
    if (!entryExists) {
      await model.users.create({
        email: email,
        password: findUser.password,
      });
    }
    const token = createToken(entryExists._id);
    return { message: message.en.VERIFIED, success: true, token: token };
  } catch (error) {
    throw error;
  }
};

module.exports.profileUpdate = async (data, id) => {
  try {
    const { email, password, phoneNumber, name, status } = data;
    const obj = { email, password, phoneNumber, name, status };
    const findUser = await model.users.findByIdAndUpdate(id, obj);
    const new_data = model.users(findUser);
    new_data.save();
    return { message: message.en.PROFILE_UPDATED, success: false };
  } catch (error) {
    throw error;
  }
};
