const UserModel = require("../models/UserModel");
const { checkUserExists, validateRegisterUser } = require("../utils/authValidator");


const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, age, email, password, address } = req.body;

        //checking if the user already exists in the database or if the same email is already registered
        if (checkUserExists(email)) {
            return res.status(400).json({ message: "User already exists" });
        }

        //checking if the user has provided all the required fields
        if (!validateRegisterUser(firstName, lastName, age, email, password, address)) {
            return res.status(400).json({ message: "Please provide all the required fields" });
        }

        //creating a new user object with the provided details
        const newUser = new UserModel({
            firstName,
            lastName,
            age,
            email,
            password,
            address
        });

        //saving the new user to the database
        await newUser.save();

        //sending a success response to the client
        res.status(201).json({ message: "User registered successfully", user: newUser });
    }
    catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};


module.exports = { registerUser };