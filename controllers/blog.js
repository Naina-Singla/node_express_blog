const blogService = require("../services/index");
module.exports.createBlog = async (req, res, next) => {
  try {
    const result = await blogService.createBlog(req.body);
    res.success(result);
  } catch (error) {
    next(error);
  }
};

module.exports.getBlog = async (req, res, next) => {
  try {
    const { id } = req.userData?.token || "";
    console.log("id", id);
    const result = await blogService.getBlog(id);
    res.success(result);
  } catch (error) {
    next(error);
  }
};

module.exports.getBlogById = async (req, res, next) => {
  try {
    const {blogId} = req.params
    const result = await blogService.getBlogById(blogId);
    console.log(3);
    res.success(result);
  } catch (error) {
    next(error);
  }
};
