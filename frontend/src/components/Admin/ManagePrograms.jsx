import React, { useEffect, useState } from 'react';
import API from '../../services/api';

const ManagePrograms = () => {
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    API.get('/programs')
      .then(res => setPrograms(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Manage Programs</h2>
      <ul>
        {programs.map(program => (
          <li key={program._id}>{program.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default ManagePrograms;