const mongoose = require("mongoose");

const Notes_Owner_Schema = new mongoose.Schema({
  tenant_id: {
    type: Number,
    required: true,
  },
  note_id: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model("Notes_Owner", Notes_Owner_Schema);
