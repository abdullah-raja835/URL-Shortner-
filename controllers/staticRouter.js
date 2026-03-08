const URL = require("../Model/url");
const User = require("../Model/user");
exports.handleRenderSignup = async (req, res) => {
  // { data: data, AllUrls: allGeneratedUrls }
  res.render("signup");
};
exports.handleRenderLogin = async (req, res) => {
  res.render("login");
};
exports.handleRenderHome = async (req, res) => {
  const allGeneratedUrls = await URL.find({ createdBy: req.userId });
  res.render("home", { AllUrls: allGeneratedUrls, userRole: req.userRole });
};
exports.handleRenderAdmin = async (req, res) => {
  const Users = await User.find({});
  const urls = await URL.find({});
  res.render("admin", { Users: Users, urls: urls });
};
