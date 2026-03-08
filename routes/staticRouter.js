const express = require("express");
const router = express.Router();
const { verifyAuth, verifyAdmin } = require("../middlewares/auth");
const {
  handleRenderSignup,
  handleRenderLogin,
  handleRenderHome,
  handleRenderAdmin,
} = require("../controllers/staticRouter");

router.get("/", handleRenderSignup);
router.get("/login", handleRenderLogin);
router.get("/home", verifyAuth, handleRenderHome);
router.get("/admin", verifyAdmin, handleRenderAdmin);
module.exports = router;
