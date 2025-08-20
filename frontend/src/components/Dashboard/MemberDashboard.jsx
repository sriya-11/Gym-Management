import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MemberDashboard = () => {
  const [memberData, setMemberData] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMemberAndPayments = async () => {
      try {
        const res = await API.get('/members/me');
        setMemberData(res.data);

        const paymentRes = await API.get(`/payments/member/${res.data._id}`);
        setPayments(paymentRes.data);
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
          navigate('/login');
        } else {
          setError('❌ Failed to fetch member data');
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMemberAndPayments();
  }, [logout, navigate]);

  if (loading) return <p style={{ textAlign: 'center' }}>Loading your dashboard...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>;

  return (
    <div style={{ maxWidth: '700px', margin: 'auto', padding: '2rem' }}>
      <h2 style={{ textAlign: 'center' }}>👤 Member Dashboard</h2>

      <div style={{
        border: '1px solid #ccc',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        backgroundColor: '#f9f9f9',
        marginBottom: '2rem'
      }}>
        <p><strong>Name:</strong> {memberData.name}</p>
        <p><strong>Email:</strong> {memberData.email}</p>
        <p><strong>Phone:</strong> {memberData.phone}</p>
        <p><strong>Gender:</strong> {memberData.gender}</p>
        <p><strong>Age:</strong> {memberData.age}</p>
      </div>

      <h3>💳 Your Payments</h3>
      {payments.length === 0 ? (
        <p>No payment history found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f0f0f0' }}>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Program</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Amount (₹)</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Method</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((pay) => (
              <tr key={pay._id}>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                  {pay.programId?.name || 'N/A'}
                </td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{pay.amount}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{pay.method}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                  {new Date(pay.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MemberDashboard;
