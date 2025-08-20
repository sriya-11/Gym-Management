// controllers/paymentController.js

const Payment = require('../models/paymentModel');

// Create a new payment
const createPayment = async (req, res) => {
  try {
    const { memberId, programId, amount, method } = req.body;

    // ✅ Validation: check required fields
    if (!memberId || !programId || !amount || !method) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const payment = new Payment({ memberId, programId, amount, method });
    await payment.save();
    res.status(201).json(payment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all payments
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find();
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payments by member ID
const getPaymentsByMember = async (req, res) => {
  try {
    const payments = await Payment.find({ memberId: req.params.memberId })
      .populate('programId', 'name'); // ✅ populate only the name field

    res.status(200).json(payments);
  } catch (err) {
    console.error('Error fetching payments:', err);
    res.status(500).json({ message: 'Server error' });
  }
};



module.exports = { createPayment, getAllPayments,getPaymentsByMember };


