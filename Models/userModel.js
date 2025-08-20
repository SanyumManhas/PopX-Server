const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
    {
        fullname:String,
        email:{type:String, unique:true},
        password:String,
        phone:String,
        company:String,
        Agency:Boolean
    },
    {versionKey: false}
)

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;