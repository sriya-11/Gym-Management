import React, { useEffect, useState } from 'react';
import API from '../../services/api';

const ManagePayments = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    API.get('/payments')
      .then(res => setPayments(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Manage Payments</h2>
      <ul>
        {payments.map(payment => (
          <li key={payment._id}>{payment.member.name} paid ₹{payment.amount}</li>
        ))}
      </ul>
    </div>
  );
};

export default ManagePayments;