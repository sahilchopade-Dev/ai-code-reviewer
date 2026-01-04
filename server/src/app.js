const express = require("express");
const cors = require("cors");
const reviewRoutes = require("./routes/reviewRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/review-code", reviewRoutes);

app.get("/", (req, res) => {
  res.json({ message: "AI Code Reviewer API is running" });
});

app.use(errorHandler);

module.exports = app;
