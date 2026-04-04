const express = require("express");
const router = express.Router();

const {registerUser}=require('../controllers/authContoroller')

router.get("/", (req, res) => {
  res.send("Hello from usersRouters");
});

router.post("/register",registerUser);

module.exports = router;
