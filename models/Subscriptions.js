const mongoose = require("mongoose");

const Subscritions_Schema = new mongoose.Schema({
  tenant_id:{
    type:Number,
    required: true
  },
  isTrue:{
    type: Boolean,
    required: true,
    default: false
  }
});

module.exports = mongoose.model("Subscriptions", Subscritions_Schema);