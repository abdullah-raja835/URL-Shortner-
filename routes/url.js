const express = require("express");
const urlController = require("../controllers/url");
const { verifyAuth } = require("../middlewares/auth");
const router = express.Router();
router.post("/home", verifyAuth, urlController.handleGenerateURL);
router.get("/:shortid", urlController.handleRedirectURL);
module.exports = router;
