const express = require("express");
const userRouter = express.Router();
const registerController = require("../controllers/user");
const blogController = require("../controllers/blog");
const {authVerify} = require('../middleware/auth_verify')

userRouter.post("/register", registerController.register);
userRouter.post("/verification", registerController.verification);
userRouter.patch("/profile_update", authVerify, registerController.profileUpdate);
userRouter.post("/blog", authVerify, blogController.createBlog);
userRouter.get("/blog", blogController.getBlog);
userRouter.get("/blog/:blogId", authVerify, blogController.getBlogById);
module.exports = userRouter;
