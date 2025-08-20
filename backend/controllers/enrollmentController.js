const Enrollment = require('../models/enrollmentModel');

// ✅ Get all enrollments
const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('memberId', 'name email')
      .populate('programId', 'name duration')
      .populate('gymId', 'name location');
    res.status(200).json(enrollments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get a single enrollment by ID
const getEnrollmentById = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id)
      .populate('memberId', 'name email')
      .populate('programId', 'name duration')
      .populate('gymId', 'name location');
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    res.status(200).json(enrollment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ Add a new enrollment
const addEnrollment = async (req, res) => {
  try {
    const { memberId, programId, gymId } = req.body;

    if (!memberId || !programId || !gymId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await Enrollment.findOne({ memberId, programId });
    if (existing) {
      return res.status(400).json({ message: 'Already enrolled in this program.' });
    }

    const newEnrollment = new Enrollment({ memberId, programId, gymId });
    const saved = await newEnrollment.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Enrollment error:", err.message);
    res.status(400).json({ message: err.message });
  }
};


// ✅ Update enrollment
const updateEnrollment = async (req, res) => {
  try {
    const updatedEnrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedEnrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    res.status(200).json(updatedEnrollment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ Delete enrollment
const deleteEnrollment = async (req, res) => {
  try {
    const deletedEnrollment = await Enrollment.findByIdAndDelete(req.params.id);
    if (!deletedEnrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    res.status(200).json({ message: 'Enrollment deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = {
  getAllEnrollments,
  getEnrollmentById,
  addEnrollment,
  updateEnrollment,
  deleteEnrollment,
};
