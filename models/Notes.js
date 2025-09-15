const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const Notes = new mongoose.Schema({
  tenant_id: {
    type: Number,
    required: true,
  },
  note: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Notes", Notes);
