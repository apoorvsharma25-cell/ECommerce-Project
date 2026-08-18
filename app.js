const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

//connection to mongoDB
connectDB().then(() => {
    console.log('Connected to MongoDB');
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });

}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});
