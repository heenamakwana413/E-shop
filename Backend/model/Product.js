const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName:{
        type:String,
    },
    productPrice:{
        type:String,
    },
    productDesc:{
        type:String,
    },
    Image:{
        type:String,
    },
    categoryId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"category"
    }
});

module.exports = mongoose.model("product",productSchema);