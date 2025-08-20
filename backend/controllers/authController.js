const Member = require('../models/memberModel');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (memberId) => {
  return jwt.sign({ id: memberId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

// Register Member
exports.registerMember = async (req, res) => {
  try {
    const { name, email, password, phone, gender, age, role='member' } = req.body;

    const existing = await Member.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const member = new Member({ name, email, password, phone, gender, age ,role });
    await member.save();

    const token = generateToken(member._id);
    res.status(201).json({ token, member });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Login Member

exports.loginMember = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login request received for:", email);

    const member = await Member.findOne({ email });
    if (!member) {
      console.log("No user found with email");
      return res.status(404).json({ error: 'Invalid email or password' });
    }

    const isMatch = await member.matchPassword(password);
    if (!isMatch) {
      console.log("Password does not match");
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: member._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: member });

  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ error: err.message });
  }
};


