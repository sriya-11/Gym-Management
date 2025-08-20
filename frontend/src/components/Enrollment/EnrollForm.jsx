import React, { useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const EnrollForm = ({ programId, programName, programPrice, gymId }) => {
  const { user, isAuthenticated } = useAuth();
  const [enrolled, setEnrolled] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [method, setMethod] = useState('upi');
  const [invoice, setInvoice] = useState(null);

  // 👇 Check structure
  console.log("Auth User:", user);

  const getMemberId = () => {
    if (user?._id) return user._id;
    if (user?.user?._id) return user.user._id;
    return null;
  };

  const handleEnrollment = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert('⚠️ Please login to enroll.');
      return;
    }

    const memberId = getMemberId();
    if (!memberId || !programId || !gymId) {
      alert('❌ Missing enrollment fields');
      return;
    }

    console.log("Sending enrollment with:", { memberId, programId, gymId });

    try {
      const res = await API.post('/enrollments', { memberId, programId, gymId });
      setEnrolled(true);
      alert('✅ Enrolled successfully!');
    } catch (err) {
      console.error("Enrollment error:", err.response?.data || err.message);
      alert(`❌ Enrollment failed: ${err.response?.data?.message || 'Unknown error'}`);
    }
  };

  const handlePayment = async () => {
    const memberId = getMemberId();
    try {
      const res = await API.post('/payments', {
        memberId,
        programId,
        amount: programPrice,
        method,
      });

      setPaymentDone(true);
      setInvoice({
        programName,
        amount: programPrice,
        method,
        date: new Date().toLocaleString(),
      });

      alert('✅ Payment successful!');
    } catch (err) {
      console.error(err);
      alert('❌ Payment failed.');
    }
  };

  return (
    <div className="enroll-form p-3 border rounded bg-light">
      {!enrolled && (
        <form onSubmit={handleEnrollment}>
          <h4>Enroll in Program</h4>
          <button type="submit" className="btn btn-primary mt-2">Enroll Now</button>
        </form>
      )}

      {enrolled && !paymentDone && (
        <div className="mt-4">
          <h5>🧾 Invoice</h5>
          <p><strong>Program:</strong> {programName}</p>
          <p><strong>Amount:</strong> ₹{programPrice}</p>

          <label htmlFor="payment-method">Select Payment Method:</label>
          <select
            className="form-select mb-2"
            id="payment-method"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
          >
            <option value="upi">UPI</option>
            <option value="card">Card</option>
            <option value="cash">Cash</option>
          </select>

          <button className="btn btn-success" onClick={handlePayment}>Pay ₹{programPrice}</button>
        </div>
      )}

      {paymentDone && invoice && (
        <div className="alert alert-success mt-3">
          <h5>✅ Payment Completed</h5>
          <p><strong>Program:</strong> {invoice.programName}</p>
          <p><strong>Amount Paid:</strong> ₹{invoice.amount}</p>
          <p><strong>Method:</strong> {invoice.method}</p>
          <p><strong>Date:</strong> {invoice.date}</p>
        </div>
      )}
    </div>
  );
};

export default EnrollForm;
