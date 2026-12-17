const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullname:{
        type:String,
    },
    email:{
        type:String,
    },
    password:{
        type:String,
    },
    image:{
        type:String,
    },
    role: {
        type:String,
        enum: ["user","admin"],
        default:"user",
    },
});

module.exports = mongoose.model("User",userSchema);