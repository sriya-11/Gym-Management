const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  phone: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
   role: {
    type: String,
    enum: ['member', 'admin'],
    default: 'member' // Default role for new users
  }
});

// Add this ✅
memberSchema.methods.matchPassword = function (enteredPassword) {
  return enteredPassword === this.password;
};

module.exports = mongoose.model('Member', memberSchema);
