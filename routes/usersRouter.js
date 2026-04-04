const express = require("express");
const router = express.Router();

const {registerUser, logInUser, logOut}=require('../controllers/authContoroller')

router.get("/", (req, res) => {
  res.send("Hello from usersRouters");
});

router.post("/register",registerUser);

router.post("/login",logInUser);

router.get('/logout',logOut)

module.exports = router;
