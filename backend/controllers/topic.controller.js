const db = require("../config/db");

exports.getTopicsByLanguage = (req, res) => {
  const languageId = req.params.languageId;
  const query = "SELECT id, language_id, title, explanation, code FROM topics WHERE language_id = ?";

  db.query(query, [languageId], (err, results) => {
    if (err) {
      console.error("Topic Controller Error:", err);
      return res.status(500).json({
        message: "Server error",
        error: err.message
      });
    }
    res.json(results);
  });
};
