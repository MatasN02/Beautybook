
const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.register = async (req,res)=>{

  const {name,email,password}=req.body;

  const user = new User({
    name,
    email,
    password
  });

  await user.save();

  res.json({
    message:"User registered"
  });

};

exports.login = async (req,res)=>{

  const {email,password}=req.body;

  const user = await User.findOne({email});

  if(!user){
    return res.status(401).json({
      message:"Invalid credentials"
    });
  }

  const token = jwt.sign(
    { id:user._id },
    "secretkey"
  );

  res.json({
    token
  });

};
