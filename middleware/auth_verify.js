const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports.authVerify = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;
    if (!authorization) {
      return res.status(400).json({ message: "Unauthorised!" });
    }
    const token = authorization.split("Bearer ")[1];
    if (!token) {
      return res.status(400).json({ messaage: "token not found" });
    }
    const decode = jwt.verify(token, process.env.SECRET_KEY);
    req.userData = decode;
    next();
  } catch (error) {
    res.status(401).json({ message: `AuthVerify error is ` + error });
  }
};
