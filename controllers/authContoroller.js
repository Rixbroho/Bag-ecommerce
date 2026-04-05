const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const productModel=require("../models/productModel")
const { generateToken } = require("../utils/generateToken");

const registerUser = async (req, res) => {
  try {
    let { fullName, email, password } = req.body;

    let existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).send("User already exists");
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    password = hash;
    let user = await userModel.create({
      fullName,
      email,
      password,
    });
    let token = generateToken(user);
    res.cookie("user", token);
    res.json({message:"user created : ", token});
  } catch (err) {
    console.log(err.message);
  }
};

const logInUser = async (req, res) => {
  let { email, password } = req.body;
  let existingUser = await userModel.findOne({ email });
  if (!existingUser){
    req.flash("Wrong password or email");
      return res.redirect('/');
  }

  bcrypt.compare(password, existingUser.password, async(err,result)=>{
    if(result) {
      let token=generateToken(existingUser);
      res.cookie('user',token);
      let products = await productModel.find();
      res.render('shop', { products: products || [] });
    } else{
      req.flash("Wrong password or email");
      return res.redirect('/');
    }
  });
};

const logOut=(req,res)=>{
    res.cookie('user',"");
    res.redirect("/");
};

module.exports.registerUser = registerUser;
module.exports.logInUser=logInUser;
module.exports.logOut=logOut