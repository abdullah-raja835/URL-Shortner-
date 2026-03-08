const mongoose = require("mongoose");
const User = require("./user");

const urlSchema = mongoose.Schema({
  OriginalLink: {
    type: String,
    required: true,
  },
  shortId: {
    type: String,
    required: true,
  },
  visitedHistory: [
    {
      timestamp: {
        type: Number,
      },
    },
  ],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});
const URL = mongoose.model("Url", urlSchema);
module.exports = URL;
