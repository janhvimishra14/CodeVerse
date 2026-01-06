const db = require("../config/db");

exports.getLanguages = (req, res) => {
  const query = "SELECT id, name FROM languages";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Language Controller Error:", err);
      return res.status(500).json({
        message: "Server error",
        error: err.message
      });
    }
    res.json(results);
  });
};
