const aynscHandler = require("express-async-handler");
const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// @desc Register a User
// @route POST /api/users/register
// @access Public

const registerUser = aynscHandler(async (req, res) => {

    const { username, email, password } = req.body;
    
    if(!username || !email || !password) {
        res.status(400);
        throw new Error('All fields are required');
    }
    
    const userExist = await User.findOne({ email });
    if (userExist) {
        res.status(400);
        throw new Error('Email already exists');
    }

    hasedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed Password: ", hasedPassword);

    const user = await User.create({
        username,
        email,
        password: hasedPassword,
    });
    
    console.log(`user created successfully ${user}`)
    if(user){
        res.status(201).json({_id: user._id, email: user.email});
    }else{
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc Login a User
// @route POST /api/users/login
// @access Public

const loginUser = aynscHandler(async (req, res) => {
    const {email, password} = req.body;
    
    if(!email || !password){
        res.status(400);
        throw new Error("All fields are required");
    }

    const userExist = await User.findOne({email});

    if (userExist && (await bcrypt.compare(password, userExist.password))) {
        const accessToken = jwt.sign({
            user:{
                username : userExist.username,
                email: userExist.email,
                id: userExist._id
            },
        }, 
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn : "15m" }
        );
        res.status(200).json({ accessToken });
    }else{
        res.status(401);
        throw new Error('Invalid credentials');
    }

    res.json({ message: "Login the user" });
});

// @desc Get Current User
// @route GET /api/users/current
// @access private

const currentUser = aynscHandler(async (req, res) => {
  res.json(req.user);
});

module.exports = { registerUser, loginUser, currentUser };