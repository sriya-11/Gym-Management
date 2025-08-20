import React, { useEffect, useState } from 'react';
import API from '../../services/api';

const EnrollmentList = () => {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    API.get('/enrollments').then(res => setEnrollments(res.data));
  }, []);

  return (
    <div>
      <h2>All Enrollments</h2>
      <ul>
        {enrollments.map(e => (
          <li key={e._id}>
            Member: {e.memberId} | Program: {e.programId} | Date: {new Date(e.date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EnrollmentList;
