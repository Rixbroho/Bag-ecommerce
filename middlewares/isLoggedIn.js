let jwt=require("jsonwebtoken");
let user=require("../models/userModel")

const isLoggedIn= async (res,req,next)=>{
    if(!req.cookies.token){
        req.flash('please login first');
        res.redirect('/')
    }
    try{
        let check=jwt.verify(req.cookies.token,env.process.JWT_KEY);
        let user=await user.findOne({email: check.email}).select("-password");
        req.user=user;
        next();
    }catch(err){
        req.flash("error","something went wrong");
        res.redirect("/ ")
    }
}

module.exports=isLoggedIn;