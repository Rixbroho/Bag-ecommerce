let jwt = require("jsonwebtoken");
let userModel = require("../models/userModel");

const isLoggedIn = async (req, res, next) => {
  if (!req.cookies.token) {
    req.flash("please login first");
    return res.redirect("/");
  }
  try {
    let check = jwt.verify(req.cookies.token, process.env.JWT_KEY);
    let user = await userModel
      .findOne({ email: check.email })
      .select("-password");
    req.user = user;
    next();
  } catch (err) {
    req.flash("error", "something went wrong");
    res.redirect("/ ");
  }
};

module.exports = isLoggedIn;
