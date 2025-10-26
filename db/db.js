const mongoose = require("mongoose");

module.exports.connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB);
  } catch (error) {
    console.log("error", error);
  }
};
