// src/pages/admin/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import API from "../../services/api";

const AdminDashboard = () => {
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    age: "",
    role: "member",
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await API.get("/members");
      setMembers(res.data);
    } catch (err) {
      console.error("Error fetching members:", err);
    }
  };

  const deleteMember = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    try {
      await API.delete(`/members/${id}`);
      fetchMembers();
    } catch (err) {
      console.error("Error deleting member:", err);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      await API.post("/members", newMember);
      setNewMember({
        name: "",
        email: "",
        phone: "",
        gender: "",
        age: "",
        role: "member",
      });
      fetchMembers();
    } catch (err) {
      console.error("Error adding member:", err);
    }
  };

  const handleChange = (e) => {
    setNewMember({ ...newMember, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-primary">Admin Dashboard - Gym Management</h2>

      {/* Add Member Form */}
      <div className="card mb-4">
        <div className="card-header bg-dark text-white">Add New Member</div>
        <div className="card-body">
          <form onSubmit={handleAddMember} className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={newMember.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={newMember.email}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={newMember.phone}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-3">
              <select
                name="gender"
                value={newMember.gender}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="col-md-3">
              <input
                type="number"
                name="age"
                placeholder="Age"
                value={newMember.age}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-3">
              <select
                name="role"
                value={newMember.role}
                onChange={handleChange}
                className="form-select"
              >
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="col-md-3">
              <button type="submit" className="btn btn-success w-100">
                Add Member
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Members Table */}
      <div className="card">
        <div className="card-header bg-primary text-white">All Members</div>
        <div className="card-body table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>Age</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.length > 0 ? (
                members.map((member) => (
                  <tr key={member._id}>
                    <td>{member.name}</td>
                    <td>{member.email}</td>
                    <td>{member.phone}</td>
                    <td>{member.gender}</td>
                    <td>{member.age}</td>
                    <td>
                      <span
                        className={`badge ${
                          member.role === "admin" ? "bg-warning" : "bg-secondary"
                        }`}
                      >
                        {member.role}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => deleteMember(member._id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center">
                    No members found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;




// import React, { useEffect, useState } from 'react';
// import API from '../../services/api';
// import { useAuth } from '../../context/AuthContext'; // Assuming you have this
// import { Navigate } from 'react-router-dom';

// const AdminDashboard = () => {
//   const { user } = useAuth();
//   const [programs, setPrograms] = useState([]);
//   const [enrollments, setEnrollments] = useState([]);
//   const [payments, setPayments] = useState([]);
//   const [gyms, setGyms] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (user?.role === 'admin') {
//       fetchAllData();
//     }
//   }, [user]);

//   const fetchAllData = async () => {
//     try {
//       setLoading(true);
//       const [progRes, enrollRes, payRes, gymRes] = await Promise.all([
//         API.get('/programs'),
//         API.get('/enrollments'),
//         API.get('/payments'),
//         API.get('/gyms'),
//       ]);
//       setPrograms(progRes.data);
//       setEnrollments(enrollRes.data);
//       setPayments(payRes.data);
//       setGyms(gymRes.data);
//     } catch (error) {
//       console.error('Admin fetch error:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteItem = async (type, id) => {
//     if (!window.confirm(`Are you sure you want to delete this ${type.slice(0, -1)}?`)) return;
//     try {
//       await API.delete(`/${type}/${id}`);
//       fetchAllData();
//     } catch (error) {
//       console.error(`Failed to delete ${type}:`, error);
//     }
//   };

//   if (!user || user.role !== 'admin') {
//     return <Navigate to="/" replace />;
//   }

//   if (loading) return <div className="p-4">Loading admin data...</div>;

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

//       {/* Programs Section */}
//       <Section title="Programs" items={programs} type="programs" deleteItem={deleteItem} renderItem={(item) => item.name} />

//       {/* Enrollments Section */}
//       <Section title="Enrollments" items={enrollments} type="enrollments" deleteItem={deleteItem} renderItem={(item) => `${item.memberName} enrolled in ${item.programName}`} />

//       {/* Payments Section */}
//       <Section title="Payments" items={payments} type="payments" deleteItem={deleteItem} renderItem={(item) => `${item.memberName} paid ₹${item.amount.toLocaleString()}`} />

//       {/* Gyms Section */}
//       <Section title="Gyms" items={gyms} type="gyms" deleteItem={deleteItem} renderItem={(item) => `${item.name} - ${item.location}`} />
//     </div>
//   );
// };

// const Section = ({ title, items, type, deleteItem, renderItem }) => (
//   <section className="mb-10">
//     <h3 className="text-xl font-semibold mb-2">{title}</h3>
//     <ul className="space-y-2">
//       {items.length === 0 ? (
//         <li className="text-gray-500">No {title.toLowerCase()} available.</li>
//       ) : (
//         items.map((item) => (
//           <li key={item._id} className="flex justify-between items-center border p-3 rounded">
//             <span>{renderItem(item)}</span>
//             <button
//               onClick={() => deleteItem(type, item._id)}
//               className="text-red-600 hover:underline"
//             >
//               Delete
//             </button>
//           </li>
//         ))
//       )}
//     </ul>
//   </section>
// );

// export default AdminDashboard;
