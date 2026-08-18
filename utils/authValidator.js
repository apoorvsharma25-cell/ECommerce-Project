const checkUserExists = async (email) => {
    try {
        const user = await UserModel.findOne({ email: email });
        if (user) {
            return true;
        }
        return false;
    }
    catch (err) {
        throw new Error(err.message);
    }
}

// const validateRegisterUser = (firstName, lastName, age, email, password, address) => {
//     if (!firstName || !age || !email || !password || !address) {
//         return false;
//     }
//     const requiredAddressFields = ['street', 'city', 'state', 'pinCode'];
//     const requiredAllFieldsPresent = ['firstName', 'age', 'email', 'password', 'address'];

//     //checking if all the fields required fields are there or not
//     for (const field of requiredAllFieldsPresent) {
//         if (!firstName || !age || !email || !password || !address) {
//             return false;
//         }
//     }

//     //checking if all the address fields are there or not
//     for (const field of requiredAddressFields) {
//         if (!address[field]) {
//             return false;
//         }
//     }

//     return true;
// };
const addressSchema = Joi.object({
    street: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    pinCode: Joi.string().required()
}).unknown(false); // Disallow unknown fields;

const registerUserSchema = Joi.object({
    firstName: Joi.string().min(4).max(30).required(),
    lastName: Joi.string().min(4).max(30).optional(),
    age: Joi.number().min(12).required(),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
    address: addressSchema.required()
}).unknown(false); // Disallow unknown fields

module.exports = { checkUserExists, validateRegisterUser };