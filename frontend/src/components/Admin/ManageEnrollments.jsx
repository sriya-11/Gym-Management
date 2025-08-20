import React, { useEffect, useState } from 'react';
import API from '../../services/api';

const ManageEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    API.get('/enrollments')
      .then(res => setEnrollments(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Manage Enrollments</h2>
      <ul>
        {enrollments.map(enrollment => (
          <li key={enrollment._id}>{enrollment.member.name} enrolled in {enrollment.program.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default ManageEnrollments;