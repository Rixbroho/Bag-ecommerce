const express = require("express");
const router = express.Router();

const {registerUser, logInUser}=require('../controllers/authContoroller')

router.get("/", (req, res) => {
  res.send("Hello from usersRouters");
});

router.post("/register",registerUser);

router.get("/login",logInUser);

module.exports = router;
