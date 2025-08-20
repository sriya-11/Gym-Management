import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../../services/api';

const ProgramDetails = () => {
  const { id } = useParams();
  const [program, setProgram] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await API.get(`/programs/${id}`);
      setProgram(res.data);
    };
    fetchDetails();
  }, [id]);

  if (!program) return <p>Loading...</p>;

  return (
    <div>
      <h2>{program.name}</h2>
      <p>Description: {program.description}</p>
      <p>Duration: {program.duration} weeks</p>
    </div>
  );
};

export default ProgramDetails;
