const express = require("express");
const router = express.Router();
const languageController = require("../controllers/language.controller");

// GET all languages
router.get("/", languageController.getLanguages);

module.exports = router;
