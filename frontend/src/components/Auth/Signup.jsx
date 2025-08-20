import React, { useState } from 'react';
import { register } from '../../services/authService';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    gender: '',
    age: '', 
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData); // send complete formData with role
      alert('Registration successful. Please login.');
      navigate('/login');
    } catch (err) {
      alert('Signup failed');
      console.error(err);
    }
  };

  return (
    <div
      className="vh-100 d-flex align-items-center"
      style={{
        backgroundImage:
          'url("https://img.freepik.com/premium-photo/3d-rendering-black-dumbbells-floor-dark-concept-fitness-room-with-training-equipments-back_67155-14961.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="container">
        <div className="row justify-content-start">
          <div className="col-md-6 offset-md-3 col-lg-4 offset-lg-7">
            <div
              className="p-4 shadow"
              style={{
                backgroundColor: 'rgba(10, 0, 0, 0.7)',
                borderRadius: '12px',
                color: 'white',
              }}
            >
              <h2 className="text-center mb-4 text-light">Sign Up</h2>
              <form onSubmit={handleSubmit}>
                {['name', 'email', 'password', 'phone', 'age'].map((field) => (
                  <div className="mb-3" key={field}>
                    <input
                      type={field === 'email' ? 'email' : field === 'password' ? 'password' : 'text'}
                      className="form-control"
                      placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                      value={formData[field]}
                      onChange={(e) =>
                        setFormData({ ...formData, [field]: e.target.value })
                      }
                      required
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        border: 'none',
                      }}
                    />
                  </div>
                ))}

                <div className="mb-3">
                  <select
                    className="form-control"
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    required
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      color: 'white',
                      border: 'none',
                    }}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-light">
                    Register
                  </button>
                </div>
              </form>
              <p className="text-center mt-3 text-light">
                Already have an account?{' '}
                <Link to="/login" className="text-decoration-none text-info">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;