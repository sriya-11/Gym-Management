// src/components/Gyms/GymList.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../services/api';

const GymList = () => {
  const [gyms, setGyms] = useState([]);

  useEffect(() => {
    const fetchGyms = async () => {
      try {
        const res = await axios.get('/gyms');
        setGyms(res.data);
      } catch (err) {
        console.error('Error fetching gyms:', err);
      }
    };
    fetchGyms();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Available Gyms</h2>
      <div className="row">
        {gyms.map((gym) => (
          <div key={gym._id} className="col-md-4 mb-4">
            <div className="card shadow rounded-4 h-100">
              <div style={{ height: '250px', overflow: 'hidden' }}>
                <img
                  src={gym.url1}
                  alt={gym.name}
                  className="card-img-top rounded-top"
                  style={{ height: '100%', width: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-title">{gym.name}</h5>
                <p className="card-text"><strong>Location:</strong> {gym.location}</p>
                <p className="card-text"><strong>Price:</strong> ₹{gym.price}</p>
                <Link to={`/gyms/${gym._id}`} className="btn btn-primary mt-2">More Details</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GymList;
