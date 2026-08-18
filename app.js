const express = require('express');
const connectDB = require('./config/db');
const authRouter = require('./routes/authRoutes');
require('dotenv').config();

const app = express();

app.use(express.json());

app.use('/api/v1/auth', authRouter);

//connection to mongoDB
connectDB().then(() => {
    console.log('Connected to MongoDB');
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });

}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});
