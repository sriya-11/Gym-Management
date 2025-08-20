import React from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const EnrollForm = ({ programId }) => {
  const { user, isAuthenticated } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('⚠️ Please login to enroll.');
      return;
    }

    try {
      await API.post('/enrollments', { memberId: user._id, programId }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        }
      });
      alert('✅ Enrollment successful!');
    } catch (err) {
      alert('❌ Enrollment failed.');
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Enroll in Program</h3>
      <button type="submit">
        {isAuthenticated ? 'Enroll Me' : 'Login to Enroll'}
      </button>
    </form>
  );
};

export default EnrollForm;
