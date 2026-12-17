const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  categoryName: {
    type: String,
  },
  categoryDesc: {
    type: String,
  },
  categoryImage: {
    type: String,
  },
});

module.exports = mongoose.model("category", categorySchema);
