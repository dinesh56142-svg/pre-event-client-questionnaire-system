require("dotenv").config();
require("./config/db");
const questionnaireRoutes = require("./routes/Questionnaire");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/questionnaire", questionnaireRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Siri Photography API Running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});