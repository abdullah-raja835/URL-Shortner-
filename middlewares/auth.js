const jwt = require("jsonwebtoken");
exports.verifyAuth = async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    console.log("Please Login to continue");
    return res.send("<h1>Please Login to access</h1> ");
  }
  const decode = await jwt.verify(token, "abc");
  req.userId = decode.id;
  req.userRole = decode.role;

  next();
};
exports.verifyAdmin = async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.end("<h1>You are not LoggedIn</h1>");
  }
  const decoded = jwt.verify(token, "abc");
  if (decoded.role != "admin") {
    return res.end("<h1>You are not admin </h1>");
  }
  req.userRole = decoded.role;
  req.userId = decoded.id;
  next();
};
