const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SENDER_EMAIL,
    pass: process.env.SENDER_PASSWORD,
  },
});

const mailSend = async (to, otp) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.SENDER_EMAIL,
      to: to,
      subject: "OTP Verification",
      text: otp,
      html: otp,
    });
  } catch (error) {
    console.log("error", error);
  }
};
module.exports = { mailSend };
