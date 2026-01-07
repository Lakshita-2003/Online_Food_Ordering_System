const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: Array,
  total: Number,
  status: { type: String, default: "Pending" },
  userEmail: String
});

module.exports = mongoose.model("Order", orderSchema);
