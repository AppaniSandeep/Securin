const express = require("express");
const dotenv = require("dotenv");
dotenv.config()
const mongoose = require("mongoose");
const app = express();
const recipeRoutes = require("./routes/recipeRoutes");

app.use(express.json());
app.use("/api", recipeRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(5000, () => console.log("Server running on port 5000"));
  });
