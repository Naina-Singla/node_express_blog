const model = require("../models/index");
const message = require("../constant/message");
const { blogValidation } = require("../validations/validation");

module.exports.createBlog = async (data) => {
  try {
    const { error } = blogValidation(data);
    if (error) {
      return { message: error.details[0].message, success: false };
    }
    const { title, description, content } = data;
    const findData = await model.blogs.findOne({ title });
    if (findData) {
      return { message: message.en.ALRAEDY_ADDED, success: false };
    }
    await model.blogs.create({ title, description, content });
    return { message: message.en.BLOG_CREATED, success: true };
  } catch (error) {
    throw error;
  }
};

module.exports.getBlog = async (id) => {
  console.log("data", id)
  try {
    if (id) {
      const data = await model.blogs.findOne({id});
      console.log(":::::::::", data)
      return { message: message.en.GET_BLOG_SUCCESSFULLY, success: true, data: data };
    }
    const blogData = await model.blogs.find({}, { title: 1, description: 1, _id: 0 });
    return { message: message.en.GET_BLOG_SUCCESSFULLY, success: true, count: blogData.length, data: blogData };
  } catch (error) {
    throw error;
  }
};


module.exports.getBlogById = async (blogId) => {  
  try {
      const data = await model.blogs.findOne({_id : blogId});
      console.log("data", data)
      if(data){
        return { message: message.en.GET_BLOG_SUCCESSFULLY, success: true, data: data };
      }
      return { message: message.en.Not_FOUND, success: true};
  } catch (error) {
    console.log(error);
    throw error;
  }
};
