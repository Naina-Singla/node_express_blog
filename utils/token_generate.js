const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports.createToken = (id) => {
  const expiresIn = "60m";
  const token = { id: id };
  const secretKey = process.env.SECRET_KEY;
  const createToken = jwt.sign({ token }, secretKey, { expiresIn });
  return createToken;
};
