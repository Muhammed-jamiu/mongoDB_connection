// console.log("Welcome to MongoDB Section...");
const mongoose = require("mongoose");

// Connection to MongoDB
mongoose
  .connect("mongodb://localhost:27017/myDatabase")
  .then(() => console.log("Connected to MongoDB...."))
  .catch((err) => console.error("Error connecting to MongoDB....:", err));
