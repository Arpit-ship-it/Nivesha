// models/User.js

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// This is the "blueprint" for a user
const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true // No two users can have the same email
    },
    password: {
        type: String,
        required: true
    },
    funds: {
        type: Number,
        default: 0 // Start with 0 funds
    }
});

// Create the model and export it
module.exports = mongoose.model('User', UserSchema);
