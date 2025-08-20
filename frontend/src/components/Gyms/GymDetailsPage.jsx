import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import EnrollForm from '../Enrollment/EnrollForm'; // ✅ import your EnrollForm component

const GymDetails = () => {
  const { gymId } = useParams();
  const { user } = useAuth();
  const [gym, setGym] = useState(null);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!gymId) {
      console.warn("Gym ID is undefined");
      setError("Gym ID is not provided.");
      setLoading(false);
      return;
    }

    const fetchGymAndPrograms = async () => {
      try {
        const [gymRes, programRes] = await Promise.all([
          API.get(`/gyms/${gymId}`),
          API.get(`/programs/gyms/${gymId}`)
        ]);
        setGym(gymRes.data);
        setPrograms(programRes.data);
      } catch (err) {
        console.error('Error fetching gym or programs:', err);
        setError("Failed to fetch gym or programs.");
      } finally {
        setLoading(false);
      }
    };

    fetchGymAndPrograms();
  }, [gymId]);

  if (loading) return <p className="text-center p-4">Loading...</p>;
  if (error) return <p className="text-danger text-center p-4">{error}</p>;
  if (!gym) return <p className="text-center p-4">No gym found.</p>;

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white p-4 shadow rounded mb-4">
        <h2 className="text-2xl font-bold mb-2">{gym.name}</h2>
        <p><strong>Location:</strong> {gym.location}</p>
        <p><strong>Description:</strong> {gym.description}</p>
        <p><strong>Contact:</strong> {gym.contact}</p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Available Programs</h3>
        {programs.length === 0 ? (
          <p>No programs available for this gym.</p>
        ) : (
          <ul className="space-y-4">
            {programs.map((program) => (
              <li key={program._id} className="border p-4 rounded shadow mb-4">
                <h4 className="text-lg font-bold">{program.name}</h4>
                <p><strong>Duration:</strong> {program.duration}</p>
                <p><strong>Price:</strong> ₹{program.price}</p>
                <p>{program.description}</p>

                {/* ✅ Replace old button with EnrollForm */}
                <EnrollForm
                  programId={program._id}
                  programName={program.name}
                  programPrice={program.price}
                  gymId={gym._id} // ✅ make sure this is passed from GymDetails
                />

              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default GymDetails;




// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import API from '../../services/api';
// import { useAuth } from '../../context/AuthContext';

// const GymDetails = () => {
//   const { gymId } = useParams();
//   const navigate = useNavigate();
//   const { user } = useAuth(); // Get current logged-in user
//   const [gym, setGym] = useState(null);
//   const [programs, setPrograms] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!gymId) {
//       console.warn("Gym ID is undefined");
//       setError("Gym ID is not provided.");
//       setLoading(false);
//       return;
//     }

//     const fetchGymAndPrograms = async () => {
//       try {
//         const [gymRes, programRes] = await Promise.all([
//           API.get(`/gyms/${gymId}`),
//           API.get(`/programs/gyms/${gymId}`)
//         ]);
//         setGym(gymRes.data);
//         setPrograms(programRes.data);
//       } catch (err) {
//         console.error('Error fetching gym or programs:', err);
//         setError("Failed to fetch gym or programs.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGymAndPrograms();
//   }, [gymId]);

//   const handleEnroll = async (programId) => {
//     if (!user) {
//       alert("Please login to enroll.");
//       return navigate('/login');
//     }

//     try {
//       const res = await API.post('/enrollments', {
//         memberId: user._id,
//         gymId,
//         programId,
//       });
//       alert("Enrollment successful!");
//     } catch (err) {
//       console.error(err);
//       alert("Enrollment failed.");
//     }
//   };

//   if (loading) return <p className="text-center p-4">Loading...</p>;
//   if (error) return <p className="text-red-500 text-center p-4">{error}</p>;
//   if (!gym) return <p className="text-center p-4">No gym found.</p>;

//   return (
//     <div className="container mx-auto p-4">
//       <div className="bg-white p-4 shadow rounded mb-6">
//         <h2 className="text-2xl font-bold mb-2">{gym.name}</h2>
//         <p><strong>Location:</strong> {gym.location}</p>
//         <p><strong>Description:</strong> {gym.description}</p>
//         <p><strong>Contact:</strong> {gym.contact}</p>
//       </div>

//       <div>
//         <h3 className="text-xl font-semibold mb-4">Available Programs</h3>
//         {programs.length === 0 ? (
//           <p>No programs available for this gym.</p>
//         ) : (
//           <ul className="space-y-4">
//             {programs.map((program) => (
//               <li key={program._id} className="border p-4 rounded shadow">
//                 <h4 className="text-lg font-bold">{program.name}</h4>
//                 <p><strong>Duration:</strong> {program.duration}</p>
//                 <p><strong>Price:</strong> ₹{program.price}</p>
//                 <p>{program.description}</p>

//                 <button className="btn btn-primary mt-2"onClick={() => handleEnroll(program._id)}>Enroll Now</button>

//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GymDetails;

