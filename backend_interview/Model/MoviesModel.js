
const mongoose = require("mongoose");


const MovieSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  Actor: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    required: true,
  }
});

module.exports = mongoose.model("Movies", MovieSchema);