import React, { useEffect, useState } from 'react';
import API from '../../services/api';

const PaymentList = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    API.get('/payments').then(res => setPayments(res.data));
  }, []);

  return (
    <div>
      <h2>All Payments</h2>
      <ul>
        {payments.map(p => (
          <li key={p._id}>
            Member: {p.memberId}, Amount: ₹{p.amount}, Method: {p.method}, Date: {new Date(p.date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PaymentList;
