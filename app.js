const express=require('express');
const app=express();

const cookieParser=require('cookie-parser');
const path=require('path');
const expressSession=require('express-session');
const flash=require("connect-flash");

const db=require('./config/mongooseConnection')
const ownersRouter=require('./routes/ownersRouter');
const usersRouter=require('./routes/usersRouter');
const productsRouter=require('./routes/productsRouter');
const loginRouter=require('./routes/index');

require('dotenv').config();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(
    expressSession({
        resave:false,
        saveUninitialized:false,
        secret: process.env.EXPRESS_SESSION_SECRET,
    })
);
app.use(flash()); 
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");

app.use('/users',usersRouter);
app.use("/owners",ownersRouter);
app.use("/products",productsRouter);
app.use('/',loginRouter);

app.listen(3000,(req,res)=>{
    console.log("backend is running in 3000 port")
})