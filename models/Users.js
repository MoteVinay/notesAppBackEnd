const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Your name is required"],
    // defaut: `User_${randomnumber}`,
  },
  email: {
    type: String,
    required: [true, "Your email address is required"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Your password is required"],
  },
  tenant_id: {
    type: Number,
    required: true,
  },
  role: {
    type: Number,
    required: true,
    default: 2,
  },
});

module.exports = mongoose.model("User", userSchema);
