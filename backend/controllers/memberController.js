const Member = require('../models/memberModel');
const jwt = require('jsonwebtoken');

// Get all members
async function getAllMembers(req, res) {
  try {
    const members = await Member.find();
    res.send(members);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
}

// Get a member by ID
async function getMemberById(req, res) {
  try {
    const { id } = req.params;
    const member = await Member.findById(id);
    if (member) {
      res.send(member);
    } else {
      res.status(404).send({ message: "Invalid ID" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
}

// Add a new member (for admin use)
async function addMember(req, res) {
  try {
    const newMember = req.body;

    // default role if not provided
    if (!newMember.role) newMember.role = 'member';

    const member = await Member.create(newMember);
    res.status(201).send(member);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
}

// Update a member
async function updateMember(req, res) {
  try {
    const { id } = req.params;
    const updatedData = req.body;
    const member = await Member.findByIdAndUpdate(id, updatedData, { new: true });
    if (member) {
      res.status(200).send(member);
    } else {
      res.status(404).send({ message: "Invalid ID" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
}

// Delete a member
async function deleteMember(req, res) {
  try {
    const { id } = req.params;
    const member = await Member.findByIdAndDelete(id);
    if (member) {
      res.status(200).send(member);
    } else {
      res.status(404).send({ message: "Invalid ID" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
}

// Member login
async function memberLogin(req, res) {
  try {
    const { email, password } = req.body;
    const member = await Member.findOne({ email });

    if (!member || member.password !== password) {
      return res.status(400).send({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: member._id, email: member.email, role: member.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.status(200).send({
      token,
      name: member.name,
      _id: member._id,
      email: member.email,
      role: member.role
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).send({ message: "Server Error" });
  }
}

// Member registration
async function registerMember(req, res) {
  try {
    const member = new Member({
      ...req.body,
      role:'member'
    });

    await member.save();

    const token = jwt.sign(
      { id: member._id, email: member.email, role: member.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(201).send({
      message: "Member registered successfully",
      token,
      name: member.name,
      _id: member._id,
      email: member.email,
      role: member.role
    });
  } catch (err) {
    console.error("Register error:", err);
    if (err.code === 11000 && err.keyPattern?.email) {
      return res.status(400).send({ message: "Email already registered" });
    }
    res.status(500).send({ message: "Server Error" });
  }
}

// Get profile of the logged-in member
const getMemberProfile = async (req, res) => {
  try {
    const member = await Member.findById(req.user.id).select('-password');
    if (!member) return res.status(404).json({ message: 'Member not found' });
    res.status(200).json(member);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = {
  getAllMembers,
  getMemberById,
  addMember,
  updateMember,
  deleteMember,
  memberLogin,
  registerMember,
  getMemberProfile
};
