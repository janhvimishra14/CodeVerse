const express = require("express");
const router = express.Router();
const questionController = require("../controllers/question.controller");

router.get("/:languageId", questionController.getQuestionsByLanguage);

module.exports = router;
