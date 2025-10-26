const userService = require("../services/index");

module.exports.register = async (req, res, next) => {
  try {
    const result = await userService.register(req.body);
    res.success(result);
  } catch (error) {
    next(error);
  }
};

module.exports.verification = async (req, res, next) => {
  try {
    const result = await userService.verification(req.body);
    res.success(result);
  } catch (error) {
    next(error);
  }
};

module.exports.profileUpdate = async (req, res, next) => {
  try {
    const { id } = req.userData?.token;
    const result = await userService.profileUpdate(req.body, id);
    res.success(result);
  } catch (error) {
    next(error);
  }
};
