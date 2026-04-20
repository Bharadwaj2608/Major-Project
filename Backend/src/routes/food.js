const express = require("express");
const router = express.Router();
const multer = require("multer");

const { analyzeFood } = require("../controllers/food/foodController");

// ⭐ setup multer
const upload = multer({ dest: "uploads/" });

// ⭐ use multer middleware
router.post("/analyze", upload.single("image"), analyzeFood);

module.exports = router;