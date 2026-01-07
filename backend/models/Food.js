const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: String,
  price: Number,
  ratings: [
    {
      user: String,
      comment: String,
      stars: Number
    }
  ]
});

module.exports = mongoose.model("Food", foodSchema);
