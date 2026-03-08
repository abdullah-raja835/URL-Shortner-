const User = require("../Model/user");
const jwt = require("jsonwebtoken");
exports.handleSignUp = async (req, res) => {
  const { name, email, password } = req.body;
  const userCount = await User.countDocuments();
  const role = userCount == 0 ? "admin" : "user";
  await User.create({
    name,
    email,
    password,
    role,
  });
  res.send(`<h1>Created User ${name}</h1>`);
};
exports.handleLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({
    email,
    password,
  });
  if (!user) {
    res.send(`<h1> User could not be found  </h1>`);
  }
  const token = await jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    "abc",
  );
  res.cookie("token", token);
  res.redirect("/home");
};

exports.handleLogout = async (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};
