const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const BlogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "registers",
    },
    title: {
      type: String,
    },
    description: {
      type: String,
    },
    content: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("blogs", BlogSchema);
