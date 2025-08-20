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
});

// Method to compare entered password with stored one (no bcrypt)
memberSchema.methods.isPasswordMatch = function (enteredPassword) {
  return enteredPassword === this.password;
};

module.exports = mongoose.model('Member', memberSchema);
