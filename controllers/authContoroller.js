const bcrypt = require("bcrypt");
const jwt=require('jsonwebtoken')
const userModel = require("../models/userModel");
const {generateToken}=require("../utils/generateToken");

const registerUser= async (req, res) => {
  try {
    let { fullName, email, password } = req.body;

    let existingUser=await userModel.findOne({email});
    if(existingUser){
        return res.status(409).send("User already exists")
    }

    bcrypt.genSalt(10, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) return res.send(err.message);
        else {
          password = hash;
          let user = await userModel.create({
            fullName,
            email,
            password,
          });
          let token=generateToken(user);
          res.cookie("user",token);
          res.send("user created : " + token)
        }
      });
    });
  } catch (err) {
    console.log(err.message);
  }
};

module.exports.registerUser=registerUser;