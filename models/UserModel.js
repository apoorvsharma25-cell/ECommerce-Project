const mongoose = require("mongoose");
//Address schema to store the address of the user
const addressSchema = new mongoose.Schema({
    street: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    pinCode: {
        type: String,
        required: true
    }
});

//Creating a user schema to store the user details in the database
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minlength: 4,
        maxlength: 30
    },
    lastName: {
        type: String,
        minlength: 4,
        maxlength: 30
    },
    age: {
        type: Number,
        required: true,
        min: 12
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    address: {
        type: addressSchema,
        required: true
    }
}, {
    timestamps: true
})

const UserModel = mongoose.model('User', userSchema);
//exporting the user model to be used in other parts of the application
module.exports = UserModel;