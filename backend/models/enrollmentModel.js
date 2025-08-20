const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  programId: { type: mongoose.Schema.Types.ObjectId, ref: 'Program', required: true },
  gymId: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
}, {
  timestamps: true // Optional: adds createdAt, updatedAt
});

module.exports = mongoose.model('Enrollment', enrollmentSchema);
