const db = require("../config/db");

// GET questions by language
exports.getQuestionsByLanguage = (req, res) => {
  const { languageId } = req.params;

  const sql = `
    SELECT id, question, a, b, c, d, answer
    FROM questions
    WHERE language_id = ?
  `;

  db.query(sql, [languageId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
};
