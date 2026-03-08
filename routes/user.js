const express = require("express");
const userController = require("../controllers/user");
const router = express.Router();
router.post("/signup", userController.handleSignUp);
router.post("/login", userController.handleLogin);
router.get("/logout", userController.handleLogout);
module.exports = router;
