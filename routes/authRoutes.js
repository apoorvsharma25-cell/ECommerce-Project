const express = require("express");
const authRouter = express.Router();
const UserModel = require("../models/UserModel");
const { registerUser } = require("../controllers/authController");


//storing the user details in the database

authRouter.post("/register", registerUser);


// export the authrouter to be used in other parts of the application
module.exports = authRouter;