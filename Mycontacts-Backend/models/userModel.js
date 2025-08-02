const mongoose = require('mongoose');

const userModel = mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please add the user"]
    },
    email:{
        type: String,
        required: [true, "Please add the email"],
        unique: [true,  "Email already exists"],
    },
    password:{
        type: String,
        required: [true, "Please add the password"],
    }
},
{
    timestamps: true
})

module.exports = mongoose.model('User', userModel);