// src/components/common/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        backgroundColor: "#333",
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "white",
      }}
    >
      {/* Left side brand + admin panel */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontSize: "20px" }}>
          GymManager
        </Link>

        {/* Show Admin Panel if role is admin */}
        {user && user.role === "admin" && (
          <Link
            to="/admin/members"
            style={{ color: "#ffd700", textDecoration: "none", fontSize: "16px" }}
          >
            Admin Panel
          </Link>
        )}
      </div>

      {/* Right side navigation */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        {!user ? (
          <>
            <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
              Login
            </Link>
            <Link to="/signup" style={{ color: "white", textDecoration: "none" }}>
              Signup
            </Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;




// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// const Navbar = () => {
//   const { user, logout, isAuthenticated } = useAuth();

//   return (
//     <nav style={navStyle}>
//       <div>
//         <Link to="/" style={brandStyle}>
//           GymManager
//         </Link>
//       </div>

//       <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
//         <Link to="/" style={linkStyle}>Home</Link>

//         {isAuthenticated && user?.role === 'admin' && (
//           <>
//             <Link to="/admin" style={linkStyle}>Admin Dashboard</Link>
//             <Link to="/admin/gyms" style={linkStyle}>Manage Gyms</Link>
//             <Link to="/admin/programs" style={linkStyle}>Manage Programs</Link>
//             <Link to="/admin/enrollments" style={linkStyle}>Manage Enrollments</Link>
//             <Link to="/admin/payments" style={linkStyle}>Manage Payments</Link>
//           </>
//         )}

//         {isAuthenticated ? (
//           <>
//             <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
//             <button onClick={logout} style={logoutBtnStyle}>Logout</button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" style={linkStyle}>Login</Link>
//             <Link to="/signup" style={linkStyle}>Signup</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// // Styles
// const navStyle = {
//   backgroundColor: '#1E293B',
//   color: '#F8FAFC',
//   padding: '1rem 2rem',
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center'
// };

// const brandStyle = {
//   color: '#38BDF8',
//   textDecoration: 'none',
//   fontSize: '1.5rem',
//   fontWeight: 'bold'
// };

// const linkStyle = {
//   color: '#F8FAFC',
//   textDecoration: 'none',
//   fontSize: '1rem'
// };

// const logoutBtnStyle = {
//   backgroundColor: '#EF4444',
//   color: 'white',
//   padding: '0.4rem 0.8rem',
//   border: 'none',
//   borderRadius: '5px',
//   cursor: 'pointer'
// };

// export default Navbar;
