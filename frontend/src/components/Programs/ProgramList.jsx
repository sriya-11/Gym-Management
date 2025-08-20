import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { Link } from 'react-router-dom';

const ProgramList = () => {
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    const fetchPrograms = async () => {
      const res = await API.get('/programs');
      setPrograms(res.data);
    };
    fetchPrograms();
  }, []);

  return (
    <div>
      <h2>Programs</h2>
      <ul>
        {programs.map(p => (
          <li key={p._id}>
            <Link to={`/programs/${p._id}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProgramList;
