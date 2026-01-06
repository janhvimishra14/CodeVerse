const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/languages", require("./routes/language.routes"));
app.use("/api/topics", require("./routes/topic.routes"));

const questionRoutes = require("./routes/question.routes");

app.use("/api/questions", questionRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
