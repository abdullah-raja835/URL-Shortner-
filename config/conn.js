const mongoose = require("mongoose");

const db = async (ConnectionString) => {
  return mongoose
    .connect(ConnectionString)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("Failed to connect to MongoDB:", err));
};

module.exports = db;
