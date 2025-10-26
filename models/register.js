const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const RegistersSchema = new mongoose.Schema(
  {
    email: {
      type: String,
    },
    password: {
      type: String,
    },
    phoneNumber: {
      type: String,
    },
    otp: {
      type: Number,
    },
  },
  { timestamps: true }
);
RegistersSchema.pre("save", async function (next) {
  if (this.isModified("password"))
    this.password = await bcrypt.hash(this.password, 10);
  next();
});
module.exports = mongoose.model("registers", RegistersSchema);
