const express = require("express");
const router = express.Router();
const topicController = require("../controllers/topic.controller");

// GET topics by language id
router.get("/:languageId", topicController.getTopicsByLanguage);

module.exports = router;
