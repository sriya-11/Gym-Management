import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="container text-center mt-5">
      <div className="p-5 bg-light rounded-4 shadow">
        <h1 className="display-5 fw-bold">Welcome to FitLife Gym Management</h1>
        <p className="lead mt-3">
          Find the perfect gym near you, check available programs, and enroll easily from one platform.
        </p>
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center mt-4">
          <Link to="/gyms" className="btn btn-primary btn-lg px-4">
            Explore Gyms
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
