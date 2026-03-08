const mongoose = require("mongoose");

// this is schema that user will have to add on this
const userSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user",
  },
});

//this is the table or collection u can say where users table will be made having a userSchema defined above
const User = mongoose.model("User", userSchema);
module.exports = User;
