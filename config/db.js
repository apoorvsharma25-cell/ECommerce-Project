const mongoose = require("mongoose");
require('dotenv').config();

//Trying to connect to MongoDB using the connection string from the .env file
const connectDB = async () => {
    return await mongoose.connect(process.env.MONGO_URI);
}

module.exports = connectDB;