const express= require("express");
const router=express.Router();
const isLoggedIn=require("../middlewares/isLoggedIn");


router.get('/',(req,res)=>{
    let error=req.flash("error")
    res.render('index',{error});
});

router.get("/shop",isLoggedIn,(req,res)=>{
    res.render("shop",{ products: products || [] });
})

router.get("/logout",isLoggedIn,(req,res)=>{
    res.cookie('user',"");
    res.redirect("/");
})

module.exports=router;